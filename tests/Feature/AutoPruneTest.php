<?php

namespace Tests\Feature;

use App\Http\Middleware\RunDuePrune;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

class AutoPruneTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->withoutVite();
        config(['inertia.ssr.enabled' => false, 'activity-log.auto_prune' => true]);
        Cache::forget(RunDuePrune::LOCK_KEY);
    }

    private function row(string $id, $date): void
    {
        DB::table('ActivityLog')->insert(['id' => $id, 'adminId' => null, 'username' => 'x', 'action' => 'update', 'resource' => 'profil', 'detail' => 'd', 'createdAt' => $date]);
    }

    public function test_old_rows_are_pruned_after_a_public_request_and_only_once_per_interval(): void
    {
        $this->row('old', now()->subMonths(13));
        $this->row('new', now());
        $this->get('/up');
        $this->assertDatabaseHas('ActivityLog', ['id' => 'old']);
        $this->get('/robots.txt');
        $this->assertDatabaseMissing('ActivityLog', ['id' => 'old']);
        $this->assertDatabaseHas('ActivityLog', ['id' => 'new']);

        $this->row('old2', now()->subMonths(14));
        $this->get('/robots.txt');
        $this->assertTrue(DB::table('ActivityLog')->where('id', 'old2')->exists(), 'Kunci 24 jam mencegah pembersihan berulang.');
    }

    public function test_can_be_disabled(): void
    {
        config(['activity-log.auto_prune' => false]);
        $this->row('old', now()->subMonths(13));
        $this->get('/robots.txt');
        $this->assertDatabaseHas('ActivityLog', ['id' => 'old']);
    }
}
