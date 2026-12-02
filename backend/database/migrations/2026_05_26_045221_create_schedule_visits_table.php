<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create("schedule_visits", function (Blueprint $table) {
            $table->id();

            // Custom fields

            $table->string('full_name');
            $table->string('phone_number');
            $table->string('position');
            $table->tinyInteger('status')->default(1);
            $table->longText('description')->nullable();
            $table->string('district');
            $table->string('municipality');
            $table->dateTime('visit_date');

            // Default columns
            $table->json('extra')->nullable();
            $table->softDeletes();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('schedule_visits');
    }
};
