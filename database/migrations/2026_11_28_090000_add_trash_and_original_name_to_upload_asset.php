<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('UploadAsset', function (Blueprint $table) {
            $table->string('originalName', 190)->nullable();
            $table->dateTime('trashedAt', 3)->nullable()->index();
            $table->string('trashedBy')->nullable();
        });
    }

    public function down(): void
    {
        Schema::table('UploadAsset', function (Blueprint $table) {
            $table->dropIndex(['trashedAt']);
        });
        Schema::table('UploadAsset', function (Blueprint $table) {
            $table->dropColumn(['originalName', 'trashedAt', 'trashedBy']);
        });
    }
};
