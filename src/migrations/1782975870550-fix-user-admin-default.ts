import { MigrationInterface, QueryRunner } from 'typeorm';

/**
 * Security fix: the "user" table's "admin" column previously defaulted to
 * TRUE, meaning every newly signed-up user was an admin by default.
 *
 * This migration only changes the DEFAULT for future inserts. It
 * deliberately does NOT modify existing rows, so no current user's admin
 * status is silently changed by running this migration. If you want to
 * revoke admin rights that were granted by the old buggy default, do that
 * as a separate, explicit, audited data change.
 */
export class FixUserAdminDefault1782975870550 implements MigrationInterface {
  name = 'FixUserAdminDefault1782975870550';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // SQLite has no ALTER COLUMN, so we rebuild the table (same pattern
    // used by the initial-schema migration for "report").
    await queryRunner.query(
      `CREATE TABLE "temporary_user" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "email" varchar NOT NULL, "password" varchar NOT NULL, "admin" boolean NOT NULL DEFAULT (0))`,
    );
    await queryRunner.query(
      `INSERT INTO "temporary_user"("id", "email", "password", "admin") SELECT "id", "email", "password", "admin" FROM "user"`,
    );
    await queryRunner.query(`DROP TABLE "user"`);
    await queryRunner.query(`ALTER TABLE "temporary_user" RENAME TO "user"`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "temporary_user" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "email" varchar NOT NULL, "password" varchar NOT NULL, "admin" boolean NOT NULL DEFAULT (1))`,
    );
    await queryRunner.query(
      `INSERT INTO "temporary_user"("id", "email", "password", "admin") SELECT "id", "email", "password", "admin" FROM "user"`,
    );
    await queryRunner.query(`DROP TABLE "user"`);
    await queryRunner.query(`ALTER TABLE "temporary_user" RENAME TO "user"`);
  }
}
