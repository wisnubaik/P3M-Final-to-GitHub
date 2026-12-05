<?php

namespace App\Http\Middleware;

use App\Support\ActivityLogs;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Log;
use Symfony\Component\HttpFoundation\Response;
use Throwable;

/**
 * Pengganti scheduler untuk hosting tanpa cron. Berjalan di terminate(), yaitu setelah respons
 * dikirim ke pengunjung, sehingga tidak memperlambat halaman. Kunci cache bersifat atomik
 * (Cache::add), jadi hanya satu permintaan yang menjalankan pembersihan dalam satu periode.
 */
class RunDuePrune
{
    public const LOCK_KEY = 'p3m:auto-prune';

    public function handle(Request $request, Closure $next): Response
    {
        return $next($request);
    }

    public function terminate(Request $request, Response $response): void
    {
        if (! config('activity-log.auto_prune') || ! $request->isMethod('GET') || $request->is('up')) {
            return;
        }

        try {
            $ttl = now()->addHours(config('activity-log.auto_prune_interval_hours'));
            if (! Cache::add(self::LOCK_KEY, now()->toIso8601String(), $ttl)) {
                return;
            }
            try {
                ActivityLogs::prune();
            } catch (Throwable $e) {
                // Gagal: coba lagi sekitar 1 jam kemudian, bukan di setiap permintaan.
                Cache::put(self::LOCK_KEY, now()->toIso8601String(), now()->addHour());
                throw $e;
            }
        } catch (Throwable $e) {
            Log::warning('Pembersihan log otomatis gagal: '.$e->getMessage());
        }
    }
}
