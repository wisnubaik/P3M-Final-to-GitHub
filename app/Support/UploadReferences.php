<?php

namespace App\Support;

use Illuminate\Support\Facades\Crypt;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

/**
 * Satu-satunya tempat yang menjawab: "berkas unggahan ini dirujuk di mana saja?".
 * Dipakai Pustaka Berkas untuk menentukan status dan menolak penghapusan.
 *
 * Aturan menambah fitur baru: tabel baru yang menyimpan URL /uploads/... WAJIB
 * didaftarkan di salah satu daftar di bawah (LIVE_LABELS, HISTORY, BACKUPS).
 * Jika memang tidak menyimpan konten, daftarkan di IGNORED. Tes
 * UploadLibraryTest akan gagal jika ada tabel yang belum diklasifikasikan.
 */
class UploadReferences
{
    /** Tabel konten yang tampil di situs atau dapat dipulihkan menjadi konten (termasuk draf dan baris di Sampah konten). */
    public const LIVE_LABELS = [
        'QuickAccessLink' => 'Akses cepat', 'Winner' => 'Pemenang hibah', 'RisetEntry' => 'Data riset',
        'HeroContent' => 'Banner utama', 'SiteSettings' => 'Identitas & kontak', 'AsesmenLapangan' => 'Asesmen',
        'ContentListItem' => 'Daftar konten', 'HubCard' => 'Kartu hub', 'RoadmapItem' => 'Peta jalan',
        'PblProyek' => 'Proyek PBL', 'Staff' => 'Tim P3M', 'TrendStat' => 'Statistik tren',
        'DocumentItem' => 'Dokumen', 'KiKarya' => 'Karya KI', 'StatEntry' => 'Statistik',
        'AcaraPeriode' => 'Periode acara', 'AcaraSkema' => 'Skema acara', 'FocusCluster' => 'Klaster fokus',
        'RisetGrup' => 'Riset grup', 'Announcement' => 'Pengumuman', 'MonevSlot' => 'Slot monev',
        'Kegiatan' => 'Kegiatan', 'TautanPengusulan' => 'Tautan pengusulan',
        'ProfileTableContent' => 'Tabel profil', 'ArchiveBlock' => 'Data Internal P3M-PNM',
        'site_navigation' => 'Menu & navigasi',
    ];

    /** Riwayat/sementara: berkas yang hanya muncul di sini boleh dihapus permanen setelah konfirmasi. */
    public const HISTORY = [
        'managed_page_revisions' => 'Riwayat revisi halaman',
        'cms_excel_imports' => 'Pratinjau impor Excel',
    ];

    /** Cadangan terenkripsi: tabel => [kolom, label]. */
    public const BACKUPS = [
        'cms_reset_backups' => ['snapshot', 'Cadangan reset konten'],
        'research_data_backups' => ['payload', 'Cadangan data riset'],
    ];

    /** Dipindai khusus karena butuh label alamat halaman. */
    public const PAGES_TABLE = 'managed_pages';

    /** Tabel yang pasti tidak menyimpan konten/URL berkas. */
    public const IGNORED = [
        'ActivityLog', 'Admin', 'AdminSession', 'RateLimit', 'ResearchContribution', 'Researcher', 'ResearcherAlias',
        'UploadAsset', 'admin_login_sessions', 'cache', 'cache_locks', 'cms_excel_locks', 'cms_reset_state',
        'failed_jobs', 'job_batches', 'jobs', 'migrations', 'password_reset_tokens', 'sessions', 'users',
    ];

    private const PATTERN = '~/uploads/([A-Za-z0-9_-]+\.(?:jpg|jpeg|png|webp|gif|svg|pdf|docx|xlsx|pptx))(?![A-Za-z0-9_-])~';

    /** @return list<string> */
    public static function classifiedTables(): array
    {
        return [...array_keys(self::LIVE_LABELS), ...array_keys(self::HISTORY), ...array_keys(self::BACKUPS), self::PAGES_TABLE, ...self::IGNORED];
    }

    /**
     * Memindai seluruh database satu kali.
     *
     * @return array{refs: array<string, array<string, array<string, true>>>, uncertain: bool}
     */
    public static function scan(): array
    {
        $refs = [];
        $uncertain = false;
        $record = function (string $text, string $kind, string $label) use (&$refs): void {
            $text = preg_replace('~\\\\+/~', '/', $text) ?? $text;
            if (preg_match_all(self::PATTERN, $text, $matches)) {
                foreach (array_unique($matches[1]) as $name) {
                    $refs[$name][$kind][$label] = true;
                }
            }
        };
        $strings = fn (object $row): string => implode("\n", array_filter((array) $row, 'is_string'));

        foreach (self::LIVE_LABELS as $table => $label) {
            if (Schema::hasTable($table)) {
                foreach (DB::table($table)->cursor() as $row) {
                    $record($strings($row), 'live', $label);
                }
            }
        }
        if (Schema::hasTable(self::PAGES_TABLE)) {
            foreach (DB::table(self::PAGES_TABLE)->cursor() as $row) {
                $record($strings($row), 'live', 'Halaman '.$row->path.($row->deleted_at ? ' (diarsipkan)' : ''));
            }
        }
        foreach (self::HISTORY as $table => $label) {
            if (Schema::hasTable($table)) {
                foreach (DB::table($table)->cursor() as $row) {
                    $record($strings($row), 'history', $label);
                }
            }
        }
        foreach (self::BACKUPS as $table => [$column, $label]) {
            if (! Schema::hasTable($table)) {
                continue;
            }
            foreach (DB::table($table)->select($column)->cursor() as $row) {
                try {
                    $record(Crypt::decryptString((string) $row->$column), 'history', $label);
                } catch (\Throwable) {
                    $uncertain = true;
                }
            }
        }

        return ['refs' => $refs, 'uncertain' => $uncertain];
    }

    /**
     * @param  array{refs: array, uncertain: bool}  $scan
     * @return array{state: string, live: list<string>, history: list<string>, uncertain: bool}
     */
    public static function describe(object $asset, array $scan): array
    {
        $found = $scan['refs'][$asset->name] ?? [];
        $live = array_keys($found['live'] ?? []);
        $history = array_keys($found['history'] ?? []);

        return [
            'state' => $asset->trashedAt !== null ? 'trash' : ($live !== [] ? 'used' : 'unused'),
            'live' => $live,
            'history' => $history,
            'uncertain' => $scan['uncertain'] && $live === [],
        ];
    }
}
