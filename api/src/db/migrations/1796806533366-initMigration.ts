import { MigrationInterface, QueryRunner } from "typeorm";

export class InitMigration1796806533366 implements MigrationInterface {
    name = 'InitMigration1796806533366'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "session_token" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "tokenHash" text NOT NULL, "isRevoked" boolean NOT NULL DEFAULT (0), "expiresAt" datetime NOT NULL, "createdAt" datetime NOT NULL DEFAULT (datetime('now')), "updatedAt" datetime NOT NULL DEFAULT (datetime('now')), "userId" integer NOT NULL, CONSTRAINT "UQ_5fe55ee68cff1e04c63ac041114" UNIQUE ("tokenHash"))`);
        await queryRunner.query(`CREATE TABLE "user" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "username" text NOT NULL, "passwordHash" text NOT NULL, CONSTRAINT "UQ_78a916df40e02a9deb1c4b75edb" UNIQUE ("username"))`);
        await queryRunner.query(`CREATE TABLE "fcm_device" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "fid" text NOT NULL, "lastSeenAt" datetime, "createdAt" datetime NOT NULL DEFAULT (datetime('now')), "userId" integer)`);
        await queryRunner.query(`CREATE TABLE "docker_snapshot" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "hostSnapshotId" integer NOT NULL)`);
        await queryRunner.query(`CREATE TABLE "host_snapshot" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "timestamp" datetime NOT NULL DEFAULT (datetime('now')), "cpuUsage" real NOT NULL, "memoryUsed" integer NOT NULL, "memoryTotal" integer NOT NULL, "hostId" integer NOT NULL)`);
        await queryRunner.query(`CREATE TABLE "host" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "displayName" text NOT NULL, "description" text, "currentTokenHash" text, "hostname" text, "operatingSystem" text, "kernel" text, "architecture" text)`);
        await queryRunner.query(`CREATE TABLE "push" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "service" text NOT NULL, "description" text NOT NULL, "priority" varchar CHECK( "priority" IN ('HIGH','MID','LOW','INFO') ) NOT NULL DEFAULT ('MID'), "createdAt" datetime NOT NULL DEFAULT (datetime('now')), "updatedAt" datetime NOT NULL DEFAULT (datetime('now')), "created_by_user_id" integer, "created_by_host_id" integer)`);
        await queryRunner.query(`CREATE TABLE "temporary_session_token" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "tokenHash" text NOT NULL, "isRevoked" boolean NOT NULL DEFAULT (0), "expiresAt" datetime NOT NULL, "createdAt" datetime NOT NULL DEFAULT (datetime('now')), "updatedAt" datetime NOT NULL DEFAULT (datetime('now')), "userId" integer NOT NULL, CONSTRAINT "UQ_5fe55ee68cff1e04c63ac041114" UNIQUE ("tokenHash"), CONSTRAINT "FK_30bf4ed44e4a6570273fb1784ac" FOREIGN KEY ("userId") REFERENCES "user" ("id") ON DELETE CASCADE ON UPDATE NO ACTION)`);
        await queryRunner.query(`INSERT INTO "temporary_session_token"("id", "tokenHash", "isRevoked", "expiresAt", "createdAt", "updatedAt", "userId") SELECT "id", "tokenHash", "isRevoked", "expiresAt", "createdAt", "updatedAt", "userId" FROM "session_token"`);
        await queryRunner.query(`DROP TABLE "session_token"`);
        await queryRunner.query(`ALTER TABLE "temporary_session_token" RENAME TO "session_token"`);
        await queryRunner.query(`CREATE TABLE "temporary_fcm_device" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "fid" text NOT NULL, "lastSeenAt" datetime, "createdAt" datetime NOT NULL DEFAULT (datetime('now')), "userId" integer, CONSTRAINT "FK_602fc6a67d2944ba97058725779" FOREIGN KEY ("userId") REFERENCES "user" ("id") ON DELETE CASCADE ON UPDATE NO ACTION)`);
        await queryRunner.query(`INSERT INTO "temporary_fcm_device"("id", "fid", "lastSeenAt", "createdAt", "userId") SELECT "id", "fid", "lastSeenAt", "createdAt", "userId" FROM "fcm_device"`);
        await queryRunner.query(`DROP TABLE "fcm_device"`);
        await queryRunner.query(`ALTER TABLE "temporary_fcm_device" RENAME TO "fcm_device"`);
        await queryRunner.query(`CREATE TABLE "temporary_docker_snapshot" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "hostSnapshotId" integer NOT NULL, CONSTRAINT "FK_ac9690f4091b4ba63558e16bdd8" FOREIGN KEY ("hostSnapshotId") REFERENCES "host_snapshot" ("id") ON DELETE CASCADE ON UPDATE NO ACTION)`);
        await queryRunner.query(`INSERT INTO "temporary_docker_snapshot"("id", "hostSnapshotId") SELECT "id", "hostSnapshotId" FROM "docker_snapshot"`);
        await queryRunner.query(`DROP TABLE "docker_snapshot"`);
        await queryRunner.query(`ALTER TABLE "temporary_docker_snapshot" RENAME TO "docker_snapshot"`);
        await queryRunner.query(`CREATE TABLE "temporary_host_snapshot" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "timestamp" datetime NOT NULL DEFAULT (datetime('now')), "cpuUsage" real NOT NULL, "memoryUsed" integer NOT NULL, "memoryTotal" integer NOT NULL, "hostId" integer NOT NULL, CONSTRAINT "FK_ab54d5cb07f3b08f6735d1c445f" FOREIGN KEY ("hostId") REFERENCES "host" ("id") ON DELETE CASCADE ON UPDATE NO ACTION)`);
        await queryRunner.query(`INSERT INTO "temporary_host_snapshot"("id", "timestamp", "cpuUsage", "memoryUsed", "memoryTotal", "hostId") SELECT "id", "timestamp", "cpuUsage", "memoryUsed", "memoryTotal", "hostId" FROM "host_snapshot"`);
        await queryRunner.query(`DROP TABLE "host_snapshot"`);
        await queryRunner.query(`ALTER TABLE "temporary_host_snapshot" RENAME TO "host_snapshot"`);
        await queryRunner.query(`CREATE TABLE "temporary_push" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "service" text NOT NULL, "description" text NOT NULL, "priority" varchar CHECK( "priority" IN ('HIGH','MID','LOW','INFO') ) NOT NULL DEFAULT ('MID'), "createdAt" datetime NOT NULL DEFAULT (datetime('now')), "updatedAt" datetime NOT NULL DEFAULT (datetime('now')), "created_by_user_id" integer, "created_by_host_id" integer, CONSTRAINT "FK_0b322e6707ca6b8778017bdfe41" FOREIGN KEY ("created_by_user_id") REFERENCES "user" ("id") ON DELETE SET NULL ON UPDATE NO ACTION, CONSTRAINT "FK_1c652a26bd71278f99b2af75a57" FOREIGN KEY ("created_by_host_id") REFERENCES "host" ("id") ON DELETE SET NULL ON UPDATE NO ACTION)`);
        await queryRunner.query(`INSERT INTO "temporary_push"("id", "service", "description", "priority", "createdAt", "updatedAt", "created_by_user_id", "created_by_host_id") SELECT "id", "service", "description", "priority", "createdAt", "updatedAt", "created_by_user_id", "created_by_host_id" FROM "push"`);
        await queryRunner.query(`DROP TABLE "push"`);
        await queryRunner.query(`ALTER TABLE "temporary_push" RENAME TO "push"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "push" RENAME TO "temporary_push"`);
        await queryRunner.query(`CREATE TABLE "push" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "service" text NOT NULL, "description" text NOT NULL, "priority" varchar CHECK( "priority" IN ('HIGH','MID','LOW','INFO') ) NOT NULL DEFAULT ('MID'), "createdAt" datetime NOT NULL DEFAULT (datetime('now')), "updatedAt" datetime NOT NULL DEFAULT (datetime('now')), "created_by_user_id" integer, "created_by_host_id" integer)`);
        await queryRunner.query(`INSERT INTO "push"("id", "service", "description", "priority", "createdAt", "updatedAt", "created_by_user_id", "created_by_host_id") SELECT "id", "service", "description", "priority", "createdAt", "updatedAt", "created_by_user_id", "created_by_host_id" FROM "temporary_push"`);
        await queryRunner.query(`DROP TABLE "temporary_push"`);
        await queryRunner.query(`ALTER TABLE "host_snapshot" RENAME TO "temporary_host_snapshot"`);
        await queryRunner.query(`CREATE TABLE "host_snapshot" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "timestamp" datetime NOT NULL DEFAULT (datetime('now')), "cpuUsage" real NOT NULL, "memoryUsed" integer NOT NULL, "memoryTotal" integer NOT NULL, "hostId" integer NOT NULL)`);
        await queryRunner.query(`INSERT INTO "host_snapshot"("id", "timestamp", "cpuUsage", "memoryUsed", "memoryTotal", "hostId") SELECT "id", "timestamp", "cpuUsage", "memoryUsed", "memoryTotal", "hostId" FROM "temporary_host_snapshot"`);
        await queryRunner.query(`DROP TABLE "temporary_host_snapshot"`);
        await queryRunner.query(`ALTER TABLE "docker_snapshot" RENAME TO "temporary_docker_snapshot"`);
        await queryRunner.query(`CREATE TABLE "docker_snapshot" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "hostSnapshotId" integer NOT NULL)`);
        await queryRunner.query(`INSERT INTO "docker_snapshot"("id", "hostSnapshotId") SELECT "id", "hostSnapshotId" FROM "temporary_docker_snapshot"`);
        await queryRunner.query(`DROP TABLE "temporary_docker_snapshot"`);
        await queryRunner.query(`ALTER TABLE "fcm_device" RENAME TO "temporary_fcm_device"`);
        await queryRunner.query(`CREATE TABLE "fcm_device" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "fid" text NOT NULL, "lastSeenAt" datetime, "createdAt" datetime NOT NULL DEFAULT (datetime('now')), "userId" integer)`);
        await queryRunner.query(`INSERT INTO "fcm_device"("id", "fid", "lastSeenAt", "createdAt", "userId") SELECT "id", "fid", "lastSeenAt", "createdAt", "userId" FROM "temporary_fcm_device"`);
        await queryRunner.query(`DROP TABLE "temporary_fcm_device"`);
        await queryRunner.query(`ALTER TABLE "session_token" RENAME TO "temporary_session_token"`);
        await queryRunner.query(`CREATE TABLE "session_token" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "tokenHash" text NOT NULL, "isRevoked" boolean NOT NULL DEFAULT (0), "expiresAt" datetime NOT NULL, "createdAt" datetime NOT NULL DEFAULT (datetime('now')), "updatedAt" datetime NOT NULL DEFAULT (datetime('now')), "userId" integer NOT NULL, CONSTRAINT "UQ_5fe55ee68cff1e04c63ac041114" UNIQUE ("tokenHash"))`);
        await queryRunner.query(`INSERT INTO "session_token"("id", "tokenHash", "isRevoked", "expiresAt", "createdAt", "updatedAt", "userId") SELECT "id", "tokenHash", "isRevoked", "expiresAt", "createdAt", "updatedAt", "userId" FROM "temporary_session_token"`);
        await queryRunner.query(`DROP TABLE "temporary_session_token"`);
        await queryRunner.query(`DROP TABLE "push"`);
        await queryRunner.query(`DROP TABLE "host"`);
        await queryRunner.query(`DROP TABLE "host_snapshot"`);
        await queryRunner.query(`DROP TABLE "docker_snapshot"`);
        await queryRunner.query(`DROP TABLE "fcm_device"`);
        await queryRunner.query(`DROP TABLE "user"`);
        await queryRunner.query(`DROP TABLE "session_token"`);
    }

}
