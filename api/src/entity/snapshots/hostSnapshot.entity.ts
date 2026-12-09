import {
    Column,
    CreateDateColumn,
    Entity,
    ManyToOne,
    OneToMany,
    PrimaryGeneratedColumn,
} from "typeorm";
import { Host } from "../host.entity";
import { DockerSnapshot } from "./dockerSnapshot.entity";

@Entity()
export class HostSnapshot {
    @PrimaryGeneratedColumn({ type: "integer" })
    id: number;

    @ManyToOne(() => Host, (host) => host.hostSnapshots, {
        onDelete: "CASCADE",
        nullable: false,
    })
    host: Host;

    @OneToMany(
        () => DockerSnapshot,
        (dockerSnapshot) => dockerSnapshot.hostSnapshot,
        { cascade: true },
    )
    dockerSnapshots: DockerSnapshot[];

    @CreateDateColumn({ type: "datetime" })
    timestamp: Date;

    // CPU

    @Column({ type: "real" })
    cpuUsage: number;

    @Column({ type: "integer" })
    memoryUsed: number;

    @Column({ type: "integer" })
    memoryTotal: number;
}
