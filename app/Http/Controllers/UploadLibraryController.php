<?php

namespace App\Http\Controllers;

use App\Support\Audit;
use App\Support\UploadReferences;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class UploadLibraryController extends Controller
{
    private const PER_PAGE = 25;

    private const PER_PAGE_OPTIONS = '10,25,50,100';

    public function page(): Response
    {
        return Inertia::render('Admin/UploadLibrary');
    }

    public function index(Request $request): JsonResponse
    {
        $data = $request->validate([
            'tab' => 'nullable|in:all,used,unused,trash', 'page' => 'nullable|integer|min:1', 'q' => 'nullable|string|max:100',
            'perPage' => 'nullable|integer|in:'.self::PER_PAGE_OPTIONS,
        ]);
        $tab = $data['tab'] ?? 'all';
        $perPage = (int) ($data['perPage'] ?? self::PER_PAGE);
        $query = mb_strtolower(trim($data['q'] ?? ''));
        $isSuperadmin = $request->user()->role === 'SUPERADMIN';
        $scan = UploadReferences::scan();
        $assets = DB::table('UploadAsset')->orderByDesc('createdAt')->orderBy('id')->get();
        $counts = ['all' => 0, 'used' => 0, 'unused' => 0, 'trash' => 0];
        $bytes = ['used' => 0, 'unused' => 0, 'trash' => 0];
        $known = [];
        $items = [];
        $missingCount = 0;
        foreach ($assets as $asset) {
            $known[$asset->name] = true;
            $info = UploadReferences::describe($asset, $scan);
            $counts['all']++;
            $counts[$info['state']]++;
            $bytes[$info['state']] += (int) $asset->size;
            $missing = ! is_file($this->path($asset->name));
            $missingCount += $missing ? 1 : 0;
            if (($tab !== 'all' && $tab !== $info['state'])
                || ($query !== '' && ! str_contains(mb_strtolower($asset->name.' '.($asset->originalName ?? '')), $query))) {
                continue;
            }
            $purgeable = $info['state'] === 'trash' && $info['live'] === [] && ! $info['uncertain'];
            $items[] = [
                'id' => $asset->id, 'name' => $asset->name, 'originalName' => $asset->originalName,
                'size' => (int) $asset->size, 'createdAt' => $asset->createdAt, 'visibility' => $asset->visibility,
                'missing' => $missing,
                'state' => $info['state'],
                'usedIn' => array_slice($info['live'], 0, 5), 'usedInMore' => max(0, count($info['live']) - 5),
                'historyOnly' => $info['live'] === [] && $info['history'] !== [],
                'historyIn' => array_slice($info['history'], 0, 5),
                'uncertain' => $info['uncertain'],
                'conflict' => $info['state'] === 'trash' && $info['live'] !== [],
                'canTrash' => $info['state'] === 'unused',
                'canPurge' => $isSuperadmin && $purgeable,
            ];
        }
        $total = count($items);
        $last = max(1, (int) ceil($total / $perPage));
        $page = min(max(1, (int) ($data['page'] ?? 1)), $last);
        $orphanCount = 0;
        $orphanBytes = 0;
        foreach (glob(storage_path('app/private/uploads').DIRECTORY_SEPARATOR.'*') ?: [] as $file) {
            if (is_file($file) && ! isset($known[basename($file)])) {
                $orphanCount++;
                $orphanBytes += (int) filesize($file);
            }
        }

        return response()->json([
            'quotaBytes' => (int) config('uploads.quota_bytes', 1073741824),
            'totalBytes' => (int) $assets->sum('size'),
            'counts' => $counts, 'bytes' => $bytes, 'uncertain' => $scan['uncertain'], 'missingCount' => $missingCount,
            'orphans' => ['count' => $orphanCount, 'bytes' => $orphanBytes],
            'total' => $total, 'page' => $page, 'last' => $last, 'perPage' => $perPage,
            'files' => array_slice($items, ($page - 1) * $perPage, $perPage),
        ])->header('Cache-Control', 'private, no-store');
    }

    public function trash(Request $request): JsonResponse
    {
        return $this->apply($request, 'trash');
    }

    public function restore(Request $request): JsonResponse
    {
        return $this->apply($request, 'restore');
    }

    public function purge(Request $request): JsonResponse
    {
        abort_unless($request->user()->role === 'SUPERADMIN', 403, 'Hanya Superadmin yang dapat menghapus berkas secara permanen.');

        return $this->apply($request, 'purge');
    }

    private function apply(Request $request, string $action): JsonResponse
    {
        $data = $request->validate([
            'ids' => 'required|array|min:1|max:50', 'ids.*' => 'required|string|max:64|distinct',
            'acknowledgeHistory' => 'sometimes|boolean',
        ]);
        $admin = $request->user();
        // Pemindaian ulang pada saat aksi: daftar di layar bisa sudah usang.
        $scan = UploadReferences::scan();
        $done = 0;
        $freed = 0;
        $skipped = [];
        foreach ($data['ids'] as $id) {
            try {
                $result = DB::transaction(function () use ($id, $action, $scan, $admin, $data) {
                    $asset = DB::table('UploadAsset')->where('id', $id)->lockForUpdate()->first();
                    if (! $asset) {
                        return ['skip' => 'Berkas tidak ditemukan.'];
                    }
                    $info = UploadReferences::describe($asset, $scan);
                    $reason = match ($action) {
                        'trash' => $this->trashBlocker($asset, $info),
                        'restore' => $this->restoreBlocker($asset),
                        default => $this->purgeBlocker($asset, $info, (bool) ($data['acknowledgeHistory'] ?? false)),
                    };
                    if ($reason !== null) {
                        return ['skip' => $reason, 'name' => $asset->name];
                    }
                    if ($action === 'trash') {
                        DB::table('UploadAsset')->where('id', $id)->update(['trashedAt' => now(), 'trashedBy' => $admin->id]);
                    } elseif ($action === 'restore') {
                        DB::table('UploadAsset')->where('id', $id)->update(['trashedAt' => null, 'trashedBy' => null]);
                    } else {
                        $path = $this->path($asset->name);
                        if (is_file($path) && ! @unlink($path)) {
                            return ['skip' => 'Berkas gagal dihapus dari server. Periksa izin folder unggahan.', 'name' => $asset->name];
                        }
                        DB::table('UploadAsset')->where('id', $id)->delete();
                    }
                    Audit::record($admin, $action, 'upload', $asset->name.($action === 'purge' ? ' ('.$asset->size.' B)' : ''));

                    return ['size' => (int) $asset->size];
                });
            } catch (\Throwable $error) {
                report($error);
                $result = ['skip' => 'Terjadi kesalahan pada server. Coba lagi.'];
            }
            if (isset($result['skip'])) {
                $skipped[] = ['id' => $id, 'name' => $result['name'] ?? null, 'reason' => $result['skip']];

                continue;
            }
            $done++;
            $freed += $action === 'purge' ? $result['size'] : 0;
        }

        return response()->json(['done' => $done, 'freedBytes' => $freed, 'skipped' => $skipped])->header('Cache-Control', 'private, no-store');
    }

    private function trashBlocker(object $asset, array $info): ?string
    {
        if ($asset->trashedAt !== null) {
            return 'Berkas sudah berada di Sampah.';
        }
        if ($info['live'] !== []) {
            return 'Masih digunakan di: '.implode(', ', array_slice($info['live'], 0, 3)).'.';
        }

        return null;
    }

    private function restoreBlocker(object $asset): ?string
    {
        if ($asset->trashedAt === null) {
            return 'Berkas tidak berada di Sampah.';
        }
        if (! is_file($this->path($asset->name))) {
            return 'Berkas fisik tidak ditemukan di server sehingga tidak dapat dipulihkan.';
        }

        return null;
    }

    private function purgeBlocker(object $asset, array $info, bool $acknowledged): ?string
    {
        if ($asset->trashedAt === null) {
            return 'Pindahkan berkas ke Sampah terlebih dahulu.';
        }
        if ($info['live'] !== []) {
            return 'Masih dirujuk konten ('.implode(', ', array_slice($info['live'], 0, 3)).'). Pulihkan berkas ini, jangan dihapus.';
        }
        if ($info['uncertain']) {
            return 'Ada cadangan terenkripsi yang tidak dapat dibaca, sehingga berkas belum boleh dianggap tidak terpakai.';
        }
        if ($info['history'] !== [] && ! $acknowledged) {
            return 'Berkas masih tercatat di '.implode(', ', array_slice($info['history'], 0, 3)).'. Konfirmasi ulang untuk melanjutkan.';
        }

        return null;
    }

    private function path(string $name): string
    {
        return storage_path('app/private/uploads').DIRECTORY_SEPARATOR.basename($name);
    }
}
