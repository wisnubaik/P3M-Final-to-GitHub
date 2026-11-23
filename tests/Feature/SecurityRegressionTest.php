<?php

namespace Tests\Feature;

use App\Models\Admin;
use App\Support\CmsExcel;
use App\Support\ManagedContent;
use App\Support\ResearchBulk;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Vite;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Str;
use Tests\TestCase;

class SecurityRegressionTest extends TestCase
{
    use RefreshDatabase;

    private const PASSWORD = 'Orion!River-47-Lantern';

    protected function setUp(): void
    {
        parent::setUp();
        $this->withoutVite();
        config(['inertia.ssr.enabled' => false]);
    }

    private function login(string $role = 'SUPERADMIN'): Admin
    {
        $admin = Admin::factory()->create(['role' => $role]);
        $this->post('/admin/login', ['email' => $admin->email, 'password' => self::PASSWORD])->assertRedirect();

        return $admin;
    }

    private function databaseLimiter(): void
    {
        config(['cache.default' => 'database']);
        RateLimiter::swap(new \Illuminate\Cache\RateLimiter(Cache::store('database')));
    }

    private function guest(): void
    {
        $this->app['auth']->forgetGuards();
        $this->flushSession();
    }

    public function test_database_cache_keeps_failed_account_confirmations_after_rollback(): void
    {
        $this->databaseLimiter();
        $actor = $this->login();
        $target = Admin::factory()->create(['role' => 'SUPERADMIN']);
        $originalHash = $target->passwordHash;
        $body = ['action' => 'resetPassword', 'confirmEmail' => $target->email, 'password' => 'wrong-password'];
        for ($attempt = 1; $attempt <= 5; $attempt++) {
            $this->patchJson('/api/admin/accounts/'.$target->id, $body)->assertUnprocessable();
            $this->assertSame($attempt, RateLimiter::attempts('account-confirm:'.$actor->id));
        }
        $this->patchJson('/api/admin/accounts/'.$target->id, [...$body, 'password' => self::PASSWORD])->assertStatus(429);
        $this->assertSame($originalHash, $target->fresh()->passwordHash);
        $this->travel(901)->seconds();
        $this->patchJson('/api/admin/accounts/'.$target->id, [...$body, 'password' => self::PASSWORD])
            ->assertOk()->assertJsonStructure(['temporaryPassword']);
        $this->assertSame(0, RateLimiter::attempts('account-confirm:'.$actor->id));
    }

    public function test_database_cache_limits_google_disconnection_password_attempts(): void
    {
        $this->databaseLimiter();
        $admin = $this->login();
        $admin->googleSubject = 'review-google-subject';
        $admin->save();
        for ($attempt = 1; $attempt <= 5; $attempt++) {
            $this->postJson('/api/admin/account/google/disconnect', ['password' => 'wrong'])->assertUnprocessable();
            $this->assertSame($attempt, RateLimiter::attempts('account-google:'.$admin->id));
        }
        $this->postJson('/api/admin/account/google/disconnect', ['password' => self::PASSWORD])->assertStatus(429);
        $this->assertSame('review-google-subject', $admin->fresh()->googleSubject);
        $this->travel(901)->seconds();
        $this->postJson('/api/admin/account/google/disconnect', ['password' => self::PASSWORD])->assertOk();
        $this->assertNull($admin->fresh()->googleSubject);
    }

    public function test_document_scope_variants_cannot_bypass_superadmin_permissions(): void
    {
        $this->login('ADMIN');
        foreach (['profil-media', 'home-media', 'home-links', 'home-prodi'] as $section) {
            $this->postJson('/api/admin/excel/documents/bulk-preview', [
                'action' => 'clear', 'config' => ['scope' => ['section' => $section]],
            ])->assertForbidden();
            foreach ([strtoupper($section), str_replace('o', "\u{00F3}", $section)] as $variant) {
                $this->postJson('/api/admin/excel/documents/bulk-preview', [
                    'action' => 'clear', 'config' => ['scope' => ['section' => $variant]],
                ])->assertUnprocessable();
            }
        }
        $this->assertDatabaseCount('cms_excel_imports', 0);
    }

    public function test_commit_rechecks_legacy_import_tokens_with_noncanonical_scopes(): void
    {
        $actor = $this->login('ADMIN');
        $definition = CmsExcel::definition(Admin::factory()->create(['role' => 'SUPERADMIN']), 'documents', ['scope' => ['section' => 'profil-media']]);
        $definition['scope']['section'] = 'PROFIL-MEDIA';
        $definition['bulkAction'] = 'clear';
        $definition['replacement'] = true;
        $definition['fingerprint'] = ResearchBulk::fingerprint(ResearchBulk::category($definition));
        $token = (string) Str::uuid();
        DB::table('cms_excel_imports')->insert([
            'id' => $token, 'admin_id' => $actor->id, 'resource' => 'documents',
            'definition' => json_encode($definition), 'payload' => json_encode(['records' => []]),
            'created_at' => now(), 'expires_at' => now()->addHour(),
        ]);
        $before = DB::table('DocumentItem')->orderBy('id')->get()->toJson();
        $this->postJson('/api/admin/excel/documents/commit', ['token' => $token])->assertUnprocessable();
        $this->assertSame($before, DB::table('DocumentItem')->orderBy('id')->get()->toJson());
        $this->assertDatabaseCount('research_data_backups', 0);
    }

    public function test_admin_can_still_clear_an_authorized_document_section(): void
    {
        $this->login('ADMIN');
        $document = $this->postJson('/api/admin/documents', [
            'section' => 'panduan', 'groupTitle' => 'Panduan', 'name' => 'Dokumen uji',
            'kind' => 'pdf', 'href' => 'https://example.com/document.pdf', 'published' => true,
        ])->assertCreated()->json();
        $preview = $this->postJson('/api/admin/excel/documents/bulk-preview', [
            'action' => 'clear', 'config' => ['scope' => ['section' => 'panduan']],
        ])->assertOk();
        $this->postJson('/api/admin/excel/documents/commit', ['token' => $preview->json('token')])->assertOk();
        $this->assertNotNull(DB::table('DocumentItem')->where('id', $document['id'])->value('deletedAt'));
    }

    public function test_unpublishing_a_parent_revokes_download_unless_another_page_uses_it(): void
    {
        $this->login();
        $url = $this->post('/api/admin/upload', [
            'file' => UploadedFile::fake()->createWithContent('review.pdf', "%PDF-1.4\nreview"), 'visibility' => 'public',
        ], ['Accept' => 'application/json'])->assertCreated()->json('url');
        try {
            $this->postJson('/api/admin/documents', [
                'section' => 'panduan', 'groupTitle' => 'Panduan', 'name' => 'Dokumen uji',
                'kind' => 'pdf', 'href' => $url, 'published' => true,
            ])->assertCreated();
            $page = DB::table('managed_pages')->where('path', '/layanan/panduan')->first();
            $this->putJson('/api/admin/managed-pages/'.$page->id, ['version' => $page->version, 'action' => 'unpublish'])->assertOk();
            $this->get($url)->assertOk();
            $this->guest();
            $this->get('/layanan/panduan')->assertNotFound();
            $this->get($url)->assertNotFound();
            $other = DB::table('managed_pages')->where('path', '/repository')->first();
            $document = ManagedContent::decode($other->published);
            $document['blocks'][] = ['url' => $url];
            DB::table('managed_pages')->where('id', $other->id)->update(['published' => json_encode($document)]);
            $this->get($url)->assertOk();
            DB::table('managed_pages')->where('id', $other->id)->update(['published' => null]);
            $this->get($url)->assertNotFound();
        } finally {
            unlink(storage_path('app/private/uploads/'.basename($url)));
        }
    }

    public function test_hidden_event_period_or_scheme_revokes_its_document_download(): void
    {
        $this->login();
        $period = $this->postJson('/api/admin/acara-periode', [
            'acara' => 'monev', 'tahun' => 2027, 'judul' => 'Monev 2027',
            'tanggalMulai' => '2027-08-01', 'tanggalSelesai' => '2027-08-31', 'timeline' => '[]', 'published' => true,
        ])->assertCreated()->json();
        $scheme = $this->postJson('/api/admin/acara-skema', [
            'acara' => 'monev', 'periodeId' => $period['id'], 'nama' => 'Skema uji', 'published' => true,
        ])->assertCreated()->json();
        $url = $this->post('/api/admin/upload', [
            'file' => UploadedFile::fake()->createWithContent('review.pdf', "%PDF-1.4\nreview"), 'visibility' => 'public',
        ], ['Accept' => 'application/json'])->assertCreated()->json('url');
        try {
            $this->postJson('/api/admin/documents', [
                'section' => 'monev', 'periodeId' => $period['id'], 'skemaId' => $scheme['id'],
                'groupTitle' => 'Dokumen skema', 'name' => 'Dokumen uji', 'kind' => 'pdf', 'href' => $url, 'published' => true,
            ])->assertCreated();
            $this->guest();
            $this->get($url)->assertOk();
            DB::table('AcaraSkema')->where('id', $scheme['id'])->update(['published' => false]);
            $this->get($url)->assertNotFound();
            DB::table('AcaraSkema')->where('id', $scheme['id'])->update(['published' => true]);
            DB::table('AcaraPeriode')->where('id', $period['id'])->update(['published' => false]);
            $this->get($url)->assertNotFound();
            DB::table('AcaraPeriode')->where('id', $period['id'])->update(['published' => true]);
            $this->get($url)->assertOk();
        } finally {
            unlink(storage_path('app/private/uploads/'.basename($url)));
        }
    }

    public function test_production_responses_restrict_scripts_and_enable_hsts_over_https(): void
    {
        \Illuminate\Support\Facades\Vite::swap(new Vite);
        $this->app->instance('env', 'production');
        $first = $this->get('https://localhost/admin/login')->assertOk()->assertHeader('Strict-Transport-Security', 'max-age=31536000');
        $csp = $first->headers->get('Content-Security-Policy');
        $this->assertStringContainsString("script-src 'self' 'nonce-", $csp);
        preg_match("/nonce-([^']+)/", $csp, $matches);
        $first->assertSee('nonce="'.$matches[1].'"', false);
        $second = $this->get('https://localhost/admin/login')->assertOk();
        $this->assertNotSame($csp, $second->headers->get('Content-Security-Policy'));
        $this->get('http://localhost/admin/login')->assertHeaderMissing('Strict-Transport-Security');
    }

    public function test_equivalent_email_spellings_share_the_same_login_limit(): void
    {
        if (DB::connection()->getDriverName() === 'sqlite') {
            DB::connection()->getPdo()->sqliteCreateCollation('REVIEW_AI', fn (string $left, string $right): int => strcmp(str_replace("\u{00E1}", 'a', mb_strtolower($left)), str_replace("\u{00E1}", 'a', mb_strtolower($right))));
            $ddl = DB::selectOne("SELECT sql FROM sqlite_master WHERE name = 'Admin'")->sql;
            $ddl = preg_replace('/("email"\s+(?:varchar(?:\(\d+\))?|text))/i', '$1 COLLATE REVIEW_AI', $ddl, 1, $changes);
            $this->assertSame(1, $changes);
            DB::statement('ALTER TABLE "Admin" RENAME TO "review_original_admin"');
            DB::statement($ddl);
        }
        $admin = Admin::factory()->create(['email' => 'admin@example.com']);
        $alias = "\u{00E1}dmin@example.com";
        $this->assertSame($admin->id, Admin::where('email', $alias)->firstOrFail()->id);
        for ($attempt = 0; $attempt < 5; $attempt++) {
            $this->postJson('/admin/login', ['email' => $admin->email, 'password' => 'wrong'])->assertUnprocessable();
        }
        $this->postJson('/admin/login', ['email' => $alias, 'password' => self::PASSWORD])->assertUnprocessable();
        $this->assertGuest();
        $this->travel(901)->seconds();
        $this->post('/admin/login', ['email' => $alias, 'password' => self::PASSWORD])->assertRedirect('/admin');
        $this->assertAuthenticatedAs($admin);
    }
}
