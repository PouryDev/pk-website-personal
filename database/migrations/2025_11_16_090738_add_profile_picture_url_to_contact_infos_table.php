<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('contact_infos', function (Blueprint $table) {
            if (!Schema::hasColumn('contact_infos', 'profile_picture_url')) {
                $table->string('profile_picture_url')->nullable()->after('stackoverflow');
            }
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('contact_infos', function (Blueprint $table) {
            if (Schema::hasColumn('contact_infos', 'profile_picture_url')) {
                $table->dropColumn('profile_picture_url');
            }
        });
    }
};
