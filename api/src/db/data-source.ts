import "reflect-metadata";
import { DataSource } from "typeorm";
import * as dotenv from "dotenv";

dotenv.config();

export default new DataSource({
    type: "better-sqlite3",
    database: process.env.DB_PATH!,

    entities: [__dirname + "/../**/*.entity{.ts,.js}"],
    migrations: [__dirname + "/db/migrations/**/*{.js,.ts}"],

    synchronize: false,
});