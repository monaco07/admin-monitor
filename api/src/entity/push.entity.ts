import {
    Column,
    CreateDateColumn,
    Entity,
    JoinColumn,
    ManyToOne,
    PrimaryGeneratedColumn,
    UpdateDateColumn,
} from "typeorm";
import { User } from "./auth/user.entity";
import { Host } from "./host.entity";

export enum PushStatus {
    HIGH = "HIGH",
    MID = "MID",
    LOW = "LOW",
    INFO = "INFO",
}

@Entity()
export class Push {
    @PrimaryGeneratedColumn({ type: "integer" })
    id: number;

    @Column({ type: "text" })
    service: string;

    @Column({ type: "text" })
    description: string;

    @Column({
        type: "varchar",
        enum: PushStatus,
        default: PushStatus.MID,
    })
    priority: PushStatus;

    @CreateDateColumn({ type: "datetime" })
    createdAt: Date;

    @UpdateDateColumn({ type: "datetime" })
    updatedAt: Date;

    @ManyToOne(() => User, {
        nullable: true,
        onDelete: "SET NULL",
    })
    @JoinColumn({ name: "created_by_user_id" })
    createdByUser: User | null;

    @ManyToOne(() => Host, {
        nullable: true,
        onDelete: "SET NULL",
    })
    @JoinColumn({ name: "created_by_host_id" })
    createdByHost: Host | null;
}
