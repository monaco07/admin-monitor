import {
    Column,
    CreateDateColumn,
    Entity,
    ManyToOne,
    PrimaryGeneratedColumn,
} from "typeorm";
import { User } from "./auth/user.entity";

@Entity()
export class FcmDevice {
    @PrimaryGeneratedColumn({ type: "integer" })
    id: number;

    @Column({ type: "text", nullable: false })
    fid: string;

    @ManyToOne(() => User, (user) => user.fcmDevices, {
        onDelete: "CASCADE",
    })
    user: User;

    @Column({ type: "datetime", nullable: true })
    lastSeenAt: Date | null;

    @CreateDateColumn({ type: "datetime" })
    createdAt: Date;
}
