<?php

return [
    'retention_months' => (int) env('ACTIVITY_LOG_RETENTION_MONTHS', 12),

    /*
    | Pembersihan otomatis tanpa cron. Pada hosting yang tidak punya scheduler (mis. InfinityFree),
    | pembersihan dipicu oleh lalu lintas web biasa: setelah respons terkirim, aplikasi memeriksa
    | apakah sudah lewat `auto_prune_interval_hours` sejak pembersihan terakhir. Jika scheduler
    | server aktif, keduanya aman berjalan bersamaan. Matikan dengan ACTIVITY_LOG_AUTO_PRUNE=false.
    */
    'auto_prune' => filter_var(env('ACTIVITY_LOG_AUTO_PRUNE', true), FILTER_VALIDATE_BOOLEAN),
    'auto_prune_interval_hours' => max(1, (int) env('ACTIVITY_LOG_AUTO_PRUNE_HOURS', 24)),
];
