<?php

namespace Tests\Feature;

use App\Models\Admin;
use App\Support\PublicLinks;
use App\Support\UploadReferences;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Str;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class UploadLibraryTest extends TestCase
{
    use RefreshDatabase;

    /** @var list<string> */
    private array $files = [];

    protected function setUp(): void
    {
        parent::setUp();
        $this->withoutVite();
        config(['inertia.ssr.enabled' => false]);
    }

    protected function tearDown(): void
    {
        foreach ($this->files as $file) {
            if (is_file($file)) {
                unlink($file);
            }
        }
        parent::tearDown();
    }

    private function login(string $role = 'SUPERADMIN'): Admin
    {
        Auth::forgetGuards();
        $this->flushSession();
        $admin = Admin::factory()->createOne(['role' => $role]);
        $this->actingAs($admin)->withSession(['admin_version' => $admin->sessionVersion, 'admin_expires_at' => time() + 43200]);

        return $admin;
    }

    private function asset(array $attributes = [], bool $withFile = true): object
    {
        $name = $attributes['name'] ?? Str::uuid().'.png';
        $directory = storage_path('app/private/uploads');
        if (! is_dir($directory)) {
            mkdir($directory, 0700, true);
        }
        $path = $directory.DIRECTORY_SEPARATOR.$name;
        if ($withFile) {
            file_put_contents($path, 'x');
        }
        $this->files[] = $path;
        $row = [
            'id' => (string) Str::uuid(), 'name' => $name, 'size' => 1, 'sha256' => str_repeat('0', 64),
            'visibility' => 'public', 'actorId' => 'test', 'createdAt' => now(),
            'originalName' => null, 'trashedAt' => null, 'trashedBy' => null, ...$attributes,
        ];
        DB::table('UploadAsset')->insert($row);

        return (object) $row;
    }

    /** json_encode bawaan menulis "\/": sengaja, agar pemindaian diuji terhadap garis miring yang di-escape. */
    private function referenceInContent(string $name): void
    {
        DB::table('site_navigation')->where('id', 'main')->update(['draft' => json_encode([['label' => 'Uji', 'href' => '/uploads/'.$name]])]);
    }

    private function referenceInHistory(string $name): void
    {
        DB::table('managed_page_revisions')->insert(['page_id' => (string) Str::uuid(), 'document' => json_encode(['url' => '/uploads/'.$name]), 'created_at' => now()]);
    }

    private function act(string $action, array $ids, array $extra = [])
    {
        return $this->postJson('/api/admin/upload-library/'.$action, ['ids' => $ids, ...$extra]);
    }

    public function test_listing_separates_used_unused_and_trash_and_names_where_a_file_is_used(): void
    {
        $this->login();
        $used = $this->asset(['originalName' => 'Panduan Monev.pdf', 'name' => Str::uuid().'.pdf']);
        $unused = $this->asset();
        $trashed = $this->asset(['trashedAt' => now()]);
        $this->referenceInContent($used->name);

        $this->getJson('/api/admin/upload-library')->assertOk()
            ->assertJsonPath('counts.all', 3)->assertJsonPath('counts.used', 1)->assertJsonPath('counts.unused', 1)->assertJsonPath('counts.trash', 1);
        $this->getJson('/api/admin/upload-library?tab=used')->assertOk()
            ->assertJsonCount(1, 'files')->assertJsonPath('files.0.name', $used->name)
            ->assertJsonPath('files.0.usedIn.0', 'Menu & navigasi')->assertJsonPath('files.0.canTrash', false);
        $this->getJson('/api/admin/upload-library?tab=unused')->assertJsonPath('files.0.name', $unused->name)->assertJsonPath('files.0.canTrash', true);
        $this->getJson('/api/admin/upload-library?tab=trash')->assertJsonPath('files.0.name', $trashed->name)->assertJsonPath('files.0.canPurge', true);
        $this->getJson('/api/admin/upload-library?q=monev')->assertJsonCount(1, 'files');
    }

    public function test_listing_is_paginated_with_a_selectable_page_size(): void
    {
        $this->login();
        for ($i = 0; $i < 12; $i++) {
            $this->asset(['createdAt' => now()->subMinutes($i)]);
        }

        $this->getJson('/api/admin/upload-library?perPage=10')->assertOk()
            ->assertJsonPath('total', 12)->assertJsonPath('perPage', 10)->assertJsonPath('last', 2)->assertJsonCount(10, 'files');
        $this->getJson('/api/admin/upload-library?perPage=10&page=2')->assertOk()
            ->assertJsonPath('page', 2)->assertJsonCount(2, 'files');
        $this->getJson('/api/admin/upload-library?perPage=10&page=99')->assertOk()->assertJsonPath('page', 2);
        $this->getJson('/api/admin/upload-library')->assertOk()->assertJsonPath('perPage', 25)->assertJsonCount(12, 'files');
        $this->getJson('/api/admin/upload-library?perPage=7')->assertStatus(422);
    }

    public function test_admin_can_trash_and_restore_unused_files_but_not_used_ones(): void
    {
        $this->login('ADMIN');
        $unused = $this->asset();
        $used = $this->asset();
        $this->referenceInContent($used->name);

        $this->act('trash', [$unused->id, $used->id])->assertOk()->assertJsonPath('done', 1)
            ->assertJsonPath('skipped.0.id', $used->id);
        $this->assertNotNull(DB::table('UploadAsset')->where('id', $unused->id)->value('trashedAt'));
        $this->assertNull(DB::table('UploadAsset')->where('id', $used->id)->value('trashedAt'));
        $this->assertFileExists(storage_path('app/private/uploads/'.$unused->name));

        $this->act('restore', [$unused->id])->assertOk()->assertJsonPath('done', 1);
        $this->assertNull(DB::table('UploadAsset')->where('id', $unused->id)->value('trashedAt'));
        $this->assertDatabaseHas('ActivityLog', ['action' => 'trash', 'resource' => 'upload', 'detail' => $unused->name]);
        $this->assertDatabaseHas('ActivityLog', ['action' => 'restore', 'resource' => 'upload', 'detail' => $unused->name]);
    }

    public function test_only_superadmin_can_purge_and_purge_removes_the_file_from_disk(): void
    {
        $this->login('ADMIN');
        $asset = $this->asset(['trashedAt' => now(), 'size' => 1]);
        $path = storage_path('app/private/uploads/'.$asset->name);
        $this->act('purge', [$asset->id])->assertForbidden();
        $this->assertFileExists($path);

        $this->login('SUPERADMIN');
        $this->act('purge', [$asset->id])->assertOk()->assertJsonPath('done', 1)->assertJsonPath('freedBytes', 1);
        $this->assertFileDoesNotExist($path);
        $this->assertDatabaseMissing('UploadAsset', ['id' => $asset->id]);
        $this->assertDatabaseHas('ActivityLog', ['action' => 'purge', 'resource' => 'upload']);
    }

    public function test_purge_requires_the_file_to_be_in_trash_first(): void
    {
        $this->login();
        $asset = $this->asset();
        $this->act('purge', [$asset->id])->assertOk()->assertJsonPath('done', 0);
        $this->assertFileExists(storage_path('app/private/uploads/'.$asset->name));
        $this->assertDatabaseHas('UploadAsset', ['id' => $asset->id]);
    }

    public function test_purge_is_refused_when_content_still_references_a_trashed_file(): void
    {
        $this->login();
        $asset = $this->asset(['trashedAt' => now()]);
        $this->referenceInContent($asset->name);
        $this->getJson('/api/admin/upload-library?tab=trash')->assertJsonPath('files.0.conflict', true)->assertJsonPath('files.0.canPurge', false);
        $this->act('purge', [$asset->id], ['acknowledgeHistory' => true])->assertOk()->assertJsonPath('done', 0);
        $this->assertFileExists(storage_path('app/private/uploads/'.$asset->name));
    }

    public function test_history_only_references_need_an_explicit_acknowledgement(): void
    {
        $this->login();
        $asset = $this->asset(['trashedAt' => now()]);
        $this->referenceInHistory($asset->name);
        $this->getJson('/api/admin/upload-library?tab=trash')->assertJsonPath('files.0.historyIn.0', 'Riwayat revisi halaman');

        $this->act('purge', [$asset->id])->assertOk()->assertJsonPath('done', 0);
        $this->assertFileExists(storage_path('app/private/uploads/'.$asset->name));
        $this->act('purge', [$asset->id], ['acknowledgeHistory' => true])->assertOk()->assertJsonPath('done', 1);
        $this->assertFileDoesNotExist(storage_path('app/private/uploads/'.$asset->name));
    }

    public function test_unreadable_backup_blocks_permanent_deletion_but_not_the_reversible_trash(): void
    {
        $this->login();
        DB::table('cms_reset_backups')->insert(['id' => (string) Str::uuid(), 'scope' => 'all', 'label' => 'Uji', 'action' => 'reset', 'actor' => 'test', 'snapshot' => 'bukan-data-terenkripsi', 'created_at' => now()]);
        $unused = $this->asset();
        $trashed = $this->asset(['trashedAt' => now()]);

        $this->getJson('/api/admin/upload-library')->assertJsonPath('uncertain', true);
        $this->act('trash', [$unused->id])->assertOk()->assertJsonPath('done', 1);
        $this->act('purge', [$trashed->id], ['acknowledgeHistory' => true])->assertOk()->assertJsonPath('done', 0);
        $this->assertFileExists(storage_path('app/private/uploads/'.$trashed->name));
    }

    public function test_trashed_files_are_not_public_and_cannot_be_linked_again(): void
    {
        $this->login();
        $asset = $this->asset();
        $this->assertTrue(PublicLinks::internalExists('/uploads/'.$asset->name, true));
        $this->act('trash', [$asset->id])->assertOk()->assertJsonPath('done', 1);
        $this->assertFalse(PublicLinks::internalExists('/uploads/'.$asset->name, true));

        Auth::forgetGuards();
        $this->flushSession();
        $this->get('/uploads/'.$asset->name)->assertNotFound();
    }

    public function test_upload_records_the_original_file_name(): void
    {
        $this->login();
        $file = UploadedFile::fake()->createWithContent('Panduan Monev 2026.pdf', "%PDF-1.4\nreview");
        $response = $this->post('/api/admin/upload', ['file' => $file, 'visibility' => 'public'], ['Accept' => 'application/json'])->assertCreated();
        $name = basename($response->json('url'));
        $this->files[] = storage_path('app/private/uploads/'.$name);
        $this->assertSame('Panduan Monev 2026.pdf', DB::table('UploadAsset')->where('name', $name)->value('originalName'));
    }

    public function test_library_page_is_available_to_admins(): void
    {
        $this->login('ADMIN');
        $this->get('/admin/pustaka-berkas')->assertOk()->assertInertia(fn (Assert $page) => $page->component('Admin/UploadLibrary'));
    }

    public function test_every_database_table_is_classified_for_upload_references(): void
    {
        $actual = array_map('strtolower', Schema::getTableListing(schemaQualified: false));
        $known = array_map('strtolower', UploadReferences::classifiedTables());
        $this->assertSame([], array_values(array_diff($actual, $known)), 'Tabel baru wajib didaftarkan di App\\Support\\UploadReferences agar berkas yang dirujuknya tidak dianggap tidak terpakai.');
    }
}
