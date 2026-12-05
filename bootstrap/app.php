<?php

use App\Http\Middleware\EnsureAdminSession;
use App\Http\Middleware\HandleInertiaRequests;
use App\Http\Middleware\ResolveManagedPage;
use App\Http\Middleware\RunDuePrune;
use App\Http\Middleware\SecurityHeaders;
use Illuminate\Auth\Access\AuthorizationException;
use Illuminate\Auth\AuthenticationException;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Exceptions\HttpResponseException;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;
use Symfony\Component\HttpKernel\Exception\HttpExceptionInterface;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->redirectGuestsTo('/admin/login');
        $middleware->redirectUsersTo('/admin');
        $middleware->trimStrings(except: ['document.blocks.*.richText.*.runs.*.text']);
        $middleware->convertEmptyStringsToNull(except: [
            fn (Request $request) => $request->is('api/admin/*'),
        ]);
        $middleware->web(append: [
            SecurityHeaders::class,
            ResolveManagedPage::class,
            HandleInertiaRequests::class,
            RunDuePrune::class,
        ]);
        $middleware->alias(['admin.session' => EnsureAdminSession::class]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->render(function (Throwable $exception, Request $request) {
            if (! $request->is('api/admin/excel/*') || $exception instanceof HttpResponseException || $exception instanceof HttpExceptionInterface || $exception instanceof ValidationException || $exception instanceof AuthenticationException || $exception instanceof AuthorizationException) {
                return null;
            }
            if ($exception instanceof Error && str_contains($exception->getMessage(), 'App\\Support\\CmsOrder')) {
                return response()->json([
                    'code' => 'EXCEL_ORDER_UNAVAILABLE',
                    'message' => 'Impor belum bisa disimpan karena komponen pengurutan data belum terpasang lengkap. Ini bukan kesalahan isi Excel. Minta pengelola teknis memasang paket perbaikan lengkap, lalu periksa ulang Excel dan konfirmasi impor.',
                ], 503);
            }

            return response()->json([
                'code' => 'EXCEL_SERVER_ERROR',
                'message' => 'Proses Excel gagal karena gangguan pada server. Muat ulang daftar untuk memeriksa hasil, lalu coba lagi. Jika tetap gagal, hubungi pengelola teknis dan sertakan waktu kejadian. Rincian teknis dicatat pada log aplikasi.',
            ], 500);
        });
        // Pesan galat bawaan Laravel (bahasa Inggris, mis. "Unauthenticated.", "Server Error") diganti
        // penjelasan bahasa Indonesia. Pesan buatan sendiri yang sudah berbahasa Indonesia tetap dipakai.
        $exceptions->render(function (Throwable $exception, Request $request) {
            if (! ($request->is('api/*') || $request->expectsJson())) {
                return null;
            }
            if ($exception instanceof ValidationException || $exception instanceof HttpResponseException) {
                return null;
            }
            $status = match (true) {
                $exception instanceof AuthenticationException => 401,
                $exception instanceof AuthorizationException => 403,
                $exception instanceof \Illuminate\Session\TokenMismatchException => 419,
                $exception instanceof HttpExceptionInterface => $exception->getStatusCode(),
                default => config('app.debug') ? null : 500,
            };
            if ($status === null) {
                return null;
            }
            $messages = [
                401 => 'Sesi Anda sudah berakhir atau Anda belum masuk. Silakan login kembali. Jika sedang mengisi formulir, salin dulu teks penting agar tidak hilang.',
                403 => 'Akun Anda tidak memiliki izin untuk tindakan ini. Hubungi superadmin jika Anda merasa seharusnya bisa melakukannya.',
                404 => 'Data atau halaman yang diminta tidak ditemukan. Mungkin sudah dihapus atau dipindahkan. Muat ulang halaman lalu coba lagi.',
                405 => 'Cara pengiriman permintaan ini tidak diizinkan untuk alamat tersebut. Muat ulang halaman lalu coba lagi.',
                409 => 'Terjadi konflik data: isi di server berbeda dengan yang ada di layar Anda. Muat ulang halaman agar perubahan orang lain tidak tertimpa.',
                413 => 'Ukuran data atau berkas yang dikirim melebihi batas server. Kecilkan ukurannya lalu coba lagi.',
                419 => 'Sesi halaman ini sudah kedaluwarsa karena terlalu lama dibiarkan. Muat ulang halaman (Ctrl+F5), login kembali bila diminta, lalu ulangi. Salin dulu teks yang belum tersimpan.',
                422 => 'Permintaan tidak dapat diproses karena isinya tidak sesuai atau data sudah berubah. Muat ulang halaman, periksa isian Anda, lalu coba lagi.',
                429 => 'Terlalu banyak permintaan dalam waktu singkat. Tunggu sebentar (sekitar satu menit) lalu coba lagi.',
                500 => 'Terjadi gangguan pada server sehingga permintaan gagal. Perubahan Anda mungkin belum tersimpan. Coba lagi beberapa saat; jika tetap terjadi, hubungi pengelola teknis dan sebutkan waktu kejadiannya.',
                503 => 'Server sedang dalam pemeliharaan atau kelebihan beban. Coba lagi dalam beberapa menit.',
            ];
            $english = ['', 'Unauthenticated.', 'This action is unauthorized.', 'CSRF token mismatch.', 'Too Many Attempts.', 'Server Error', 'Not Found', 'Forbidden', 'Unauthorized', 'Page Expired', 'Method Not Allowed', 'Service Unavailable', 'Payload Too Large', 'Too Many Requests', 'Conflict', 'Unprocessable Entity', 'Unprocessable Content'];
            $message = trim($exception->getMessage());
            if (in_array($message, $english, true)) {
                $message = $messages[$status] ?? 'Permintaan belum berhasil ('.$status.'). Muat ulang halaman lalu coba lagi.';
            }
            $headers = $exception instanceof HttpExceptionInterface ? $exception->getHeaders() : [];
            if ($status === 429 && isset($headers['Retry-After'])) {
                $message .= ' Coba lagi dalam '.(int) $headers['Retry-After'].' detik.';
            }

            return response()->json(['message' => $message, 'error' => $message], $status, $headers);
        });
        $exceptions->shouldRenderJsonWhen(
            fn (Request $request) => $request->is('api/*') || $request->expectsJson(),
        );
    })->create();
