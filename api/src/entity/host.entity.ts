import { Column, Entity, OneToMany, PrimaryGeneratedColumn, TreeRepository } from "typeorm";
import { HostSnapshot } from "./snapshots/hostSnapshot.entity";

@Entity()
export class Host {
    @PrimaryGeneratedColumn()
    id: number

    @Column()
    displayName: string

    @Column({nullable: true})
    description: string

    @Column({nullable: true})
    currentTokenHash: string

    // ----------------- Optionale für Entities

    @Column({ nullable: true})
    hostname: string;
    
    @Column({ nullable: true})
    operatingSystem: string;

    @Column({ nullable: true})
    kernel: string;

    @Column({ nullable: true })
    architecture: string;
    
    // *********************************
    // REFERENZEN
    // *********************************
    @OneToMany(() => HostSnapshot, (snapshot) => snapshot.host, {cascade: true})
    hostSnapshots: HostSnapshot[];

}