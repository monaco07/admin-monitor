import {
    Column,
    CreateDateColumn,
    Entity,
    ManyToOne,
    OneToMany,
    PrimaryGeneratedColumn,
    TreeRepository,
} from "typeorm";
import { HostSnapshot } from "./snapshots/hostSnapshot.entity";
import { User } from "./auth/user.entity";

@Entity()
export class FcmDevice {
    
    @PrimaryGeneratedColumn("uuid")
    id: string;

    @Column({ type: "text" })
    token: string;

    @ManyToOne(() => User, (user) => user.fcmDevices, {
        onDelete: "CASCADE",
    })
    user: User;

    @Column({ type: "datetime", nullable: true })
    lastSeenAt: Date;

    @CreateDateColumn()
    createdAt: Date;

    // TODO: lastSeenAt, isActive etc.
}
