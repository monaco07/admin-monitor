import "reflect-metadata";
import { DataSource } from "typeorm";
import * as dotenv from "dotenv";
import path from "path";

dotenv.config();

export default new DataSource({
    type: "better-sqlite3",
    database: path.resolve(process.cwd(), process.env.DB_PATH!),

    entities: [__dirname + "/../**/*.entity{.ts,.js}"],
    migrations: [__dirname + "/migrations/**/*{.js,.ts}"],

    synchronize: false,
});