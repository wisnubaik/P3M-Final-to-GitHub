<?php

namespace App\Support;

use Illuminate\Support\Facades\DB;

class PublishedAssets
{
    public static function contextVisible(string $table, object $row): bool
    {
        $paths = match ($table) {
            'DocumentItem' => [match ($row->section) {
                'profil-media' => '/profil',
                'home-media', 'home-links', 'home-prodi' => '/',
                'repository' => '/repository',
                'monev', 'semhas', 'ki', 'panduan' => '/layanan/'.$row->section,
                'luaran', 'laporan-keuangan', 'mitra', 'kegiatan', 'sinta', 'tkt' => '/informasi/'.$row->section,
                default => null,
            }],
            'Announcement' => ['/informasi/pengumuman'],
            'RisetGrup' => ['/riset-grup'],
            'Staff' => ['/hubungi'],
            'Kegiatan' => ['/informasi/kegiatan'],
            'HubCard' => ['/'.$row->hub],
            'QuickAccessLink', 'TautanPengusulan' => ['/'],
            default => [],
        };
        $visible = false;
        foreach ($paths as $path) {
            if ($path !== null && ManagedContent::page($path)?->published !== null) {
                $visible = true;
                break;
            }
        }
        if (! $visible) {
            return false;
        }
        if ($table !== 'DocumentItem' || ! in_array($row->section, ['monev', 'semhas'], true) || $row->skemaId === null) {
            return true;
        }

        return DB::table('AcaraSkema as scheme')
            ->join('AcaraPeriode as period', 'period.id', '=', 'scheme.periodeId')
            ->where('scheme.id', $row->skemaId)->where('period.id', $row->periodeId)
            ->where('scheme.acara', $row->section)->where('period.acara', $row->section)
            ->whereNull('scheme.deletedAt')->whereNull('period.deletedAt')
            ->where('scheme.published', true)->where('period.published', true)->exists();
    }
}
