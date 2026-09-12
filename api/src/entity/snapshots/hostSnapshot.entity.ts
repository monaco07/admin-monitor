import { Column, CreateDateColumn, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn, } from "typeorm";
import { Host } from "../host.entity";
import { DockerSnapshot } from "./dockerSnapshot.entity";

@Entity()
export class HostSnapshot {

    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => Host, (host) => host.hostSnapshots,
        { onDelete: 'CASCADE' }
    )
    host: Host;

    @OneToMany(() => DockerSnapshot, (dockerSnapshot) => dockerSnapshot.hostSnapshot, { cascade: true })
    dockerSnapshots: DockerSnapshot[];

    @CreateDateColumn()
    timestamp: Date;

    // CPU
    @Column({ type: 'double' })
    cpuUsage: number;
   
    @Column({ type: 'bigint' })
    memoryUsed: number;

    @Column({ type: 'bigint' })
    memoryTotal: number;
}