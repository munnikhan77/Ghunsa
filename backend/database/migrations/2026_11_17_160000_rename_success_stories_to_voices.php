<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\QueryException;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * "Success stories" are now "voices" everywhere — menu, routes and website
     * section. The rows themselves do not change, only the names around them.
     */
    public function up(): void
    {
        if (Schema::hasTable('success_stories') && ! Schema::hasTable('voices')) {
            $this->renameOrCopy('success_stories', 'voices');
        }

        // Mediable stores the owning class and a tag built from it
        // ('upload_' . strtolower(class_basename($model))), so every attached
        // thumbnail would be orphaned by the rename if these were left behind.
        DB::table('mediables')
            ->where('mediable_type', 'App\\Models\\SuccessStory')
            ->update([
                'mediable_type' => 'App\\Models\\Voice',
                'tag' => 'upload_voice',
            ]);
    }

    public function down(): void
    {
        // up() may have copied rather than renamed, in which case
        // `success_stories` is still there. Prefer restoring the original table
        // over renaming back onto a name that already exists.
        if (Schema::hasTable('voices')) {
            if (! Schema::hasTable('success_stories')) {
                $this->renameOrCopy('voices', 'success_stories');
            } else {
                $this->copyRowsMissingFrom('voices', 'success_stories');
            }
        }

        DB::table('mediables')
            ->where('mediable_type', 'App\\Models\\Voice')
            ->update([
                'mediable_type' => 'App\\Models\\SuccessStory',
                'tag' => 'upload_successstory',
            ]);
    }

    /**
     * MySQL's RENAME TABLE needs ALTER *and DROP* on the source table. Deploy
     * users are often granted everything except DROP, which fails the whole
     * migration with "DROP command denied ... for table 'success_stories'".
     *
     * Where the rename is allowed we still do the clean thing. Where it is
     * refused purely on privileges we copy instead — that needs only
     * CREATE/SELECT/INSERT — and leave the source table for an operator to
     * remove by hand. Any other database error is a real failure and rethrown.
     */
    private function renameOrCopy(string $from, string $to): void
    {
        try {
            Schema::rename($from, $to);

            return;
        } catch (QueryException $e) {
            if (! $this->isPrivilegeError($e)) {
                throw $e;
            }
        }

        // `LIKE` reproduces the columns, primary key and indexes, so the
        // foreign keys that later migrations point at `voices.id` still bind.
        DB::statement("CREATE TABLE `{$to}` LIKE `{$from}`");
        DB::statement("INSERT INTO `{$to}` SELECT * FROM `{$from}`");

        Log::warning(sprintf(
            'Copied `%s` to `%s` because the database user lacks DROP and could not '
            .'RENAME. The old table still holds a duplicate of the data and should be '
            .'removed once privileges allow: DROP TABLE `%s`;',
            $from,
            $to,
            $from
        ));
    }

    /**
     * Used on rollback when both tables exist: top the destination up with any
     * rows that only exist in the source, matched on primary key.
     */
    private function copyRowsMissingFrom(string $from, string $to): void
    {
        DB::statement(
            "INSERT INTO `{$to}` SELECT s.* FROM `{$from}` s
             LEFT JOIN `{$to}` d ON d.id = s.id
             WHERE d.id IS NULL"
        );
    }

    /**
     * MySQL reports a missing grant as error 1142 ("command denied"); 1044 and
     * 1045 cover the database/user level variants of the same problem.
     */
    private function isPrivilegeError(QueryException $e): bool
    {
        return in_array((int) ($e->errorInfo[1] ?? 0), [1142, 1044, 1045], true);
    }
};
