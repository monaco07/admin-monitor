import { Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { HostSnapshot } from "./hostSnapshot.entity";

@Entity()
export class DockerSnapshot {
    @PrimaryGeneratedColumn({ type: "integer" })
    id: number;

    @ManyToOne(
        () => HostSnapshot,
        (hostSnapshot) => hostSnapshot.dockerSnapshots,
        {
            onDelete: "CASCADE",
            nullable: false,
        },
    )
    hostSnapshot: HostSnapshot;
}
