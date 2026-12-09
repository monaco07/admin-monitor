import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialSchema1796804995745 implements MigrationInterface {
    name = 'InitialSchema1796804995745'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "temporary_push" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "service" text NOT NULL, "description" text NOT NULL, "priority" varchar CHECK( "priority" IN ('HIGH','MID','LOW','INFO') ) NOT NULL DEFAULT ('MID'), "createdAt" datetime NOT NULL DEFAULT (datetime('now')), "updatedAt" datetime NOT NULL DEFAULT (datetime('now')), "created_by_user_id" integer, "created_by_host_id" integer, CONSTRAINT "FK_1c652a26bd71278f99b2af75a57" FOREIGN KEY ("created_by_host_id") REFERENCES "host" ("id") ON DELETE SET NULL ON UPDATE NO ACTION, CONSTRAINT "FK_0b322e6707ca6b8778017bdfe41" FOREIGN KEY ("created_by_user_id") REFERENCES "user" ("id") ON DELETE SET NULL ON UPDATE NO ACTION)`);
        await queryRunner.query(`INSERT INTO "temporary_push"("id", "service", "description", "priority", "createdAt", "updatedAt", "created_by_user_id", "created_by_host_id") SELECT "id", "service", "description", "priority", "createdAt", "updatedAt", "created_by_user_id", "created_by_host_id" FROM "push"`);
        await queryRunner.query(`DROP TABLE "push"`);
        await queryRunner.query(`ALTER TABLE "temporary_push" RENAME TO "push"`);
        await queryRunner.query(`CREATE TABLE "temporary_push" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "service" text NOT NULL, "description" text NOT NULL, "priority" varchar CHECK( "priority" IN ('HIGH','MID','LOW','INFO') ) NOT NULL DEFAULT ('MID'), "createdAt" datetime NOT NULL DEFAULT (datetime('now')), "updatedAt" datetime NOT NULL DEFAULT (datetime('now')), "created_by_user_id" integer, "created_by_host_id" integer, CONSTRAINT "FK_1c652a26bd71278f99b2af75a57" FOREIGN KEY ("created_by_host_id") REFERENCES "host" ("id") ON DELETE SET NULL ON UPDATE NO ACTION, CONSTRAINT "FK_0b322e6707ca6b8778017bdfe41" FOREIGN KEY ("created_by_user_id") REFERENCES "user" ("id") ON DELETE SET NULL ON UPDATE NO ACTION)`);
        await queryRunner.query(`INSERT INTO "temporary_push"("id", "service", "description", "priority", "createdAt", "updatedAt", "created_by_user_id", "created_by_host_id") SELECT "id", "service", "description", "priority", "createdAt", "updatedAt", "created_by_user_id", "created_by_host_id" FROM "push"`);
        await queryRunner.query(`DROP TABLE "push"`);
        await queryRunner.query(`ALTER TABLE "temporary_push" RENAME TO "push"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "push" RENAME TO "temporary_push"`);
        await queryRunner.query(`CREATE TABLE "push" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "service" text NOT NULL, "description" text NOT NULL, "priority" varchar CHECK( "priority" IN ('HIGH','MID','LOW','INFO') ) NOT NULL DEFAULT ('MID'), "createdAt" datetime NOT NULL DEFAULT (datetime('now')), "updatedAt" datetime NOT NULL DEFAULT (datetime('now')), "created_by_user_id" integer, "created_by_host_id" integer, CONSTRAINT "FK_1c652a26bd71278f99b2af75a57" FOREIGN KEY ("created_by_host_id") REFERENCES "host" ("id") ON DELETE SET NULL ON UPDATE NO ACTION, CONSTRAINT "FK_0b322e6707ca6b8778017bdfe41" FOREIGN KEY ("created_by_user_id") REFERENCES "user" ("id") ON DELETE SET NULL ON UPDATE NO ACTION)`);
        await queryRunner.query(`INSERT INTO "push"("id", "service", "description", "priority", "createdAt", "updatedAt", "created_by_user_id", "created_by_host_id") SELECT "id", "service", "description", "priority", "createdAt", "updatedAt", "created_by_user_id", "created_by_host_id" FROM "temporary_push"`);
        await queryRunner.query(`DROP TABLE "temporary_push"`);
        await queryRunner.query(`ALTER TABLE "push" RENAME TO "temporary_push"`);
        await queryRunner.query(`CREATE TABLE "push" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "service" text NOT NULL, "description" text NOT NULL, "priority" varchar CHECK( "priority" IN ('HIGH','MID','LOW','INFO') ) NOT NULL DEFAULT ('MID'), "createdAt" datetime NOT NULL DEFAULT (datetime('now')), "updatedAt" datetime NOT NULL DEFAULT (datetime('now')), "created_by_user_id" integer, "created_by_host_id" integer, CONSTRAINT "FK_1c652a26bd71278f99b2af75a57" FOREIGN KEY ("created_by_host_id") REFERENCES "host" ("id") ON DELETE SET NULL ON UPDATE NO ACTION, CONSTRAINT "FK_0b322e6707ca6b8778017bdfe41" FOREIGN KEY ("created_by_user_id") REFERENCES "user" ("id") ON DELETE SET NULL ON UPDATE NO ACTION)`);
        await queryRunner.query(`INSERT INTO "push"("id", "service", "description", "priority", "createdAt", "updatedAt", "created_by_user_id", "created_by_host_id") SELECT "id", "service", "description", "priority", "createdAt", "updatedAt", "created_by_user_id", "created_by_host_id" FROM "temporary_push"`);
        await queryRunner.query(`DROP TABLE "temporary_push"`);
    }

}
