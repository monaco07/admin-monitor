import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { HostSnapshot } from "./snapshots/hostSnapshot.entity";

@Entity()
export class Host {
    @PrimaryGeneratedColumn({ type: "integer" })
    id: number;

    @Column({ type: "text" })
    displayName: string;

    @Column({ type: "text", nullable: true })
    description: string | null;

    @Column({ type: "text", nullable: true })
    currentTokenHash: string | null;

    // Optionale Informationen

    @Column({ type: "text", nullable: true })
    hostname: string | null;

    @Column({ type: "text", nullable: true })
    operatingSystem: string | null;

    @Column({ type: "text", nullable: true })
    kernel: string | null;

    @Column({ type: "text", nullable: true })
    architecture: string | null;

    // Referenzen

    @OneToMany(() => HostSnapshot, (snapshot) => snapshot.host, {
        cascade: true,
    })
    hostSnapshots: HostSnapshot[];
}
