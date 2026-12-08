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

    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    service: string;

    @Column()
    description: string;

    @Column({
        type: "text",
        enum: PushStatus,
        default: PushStatus.MID,
    })
    priority: PushStatus;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;

    @ManyToOne(() => User, {
        nullable: true,
        onDelete: 'SET NULL',
    })
    @JoinColumn({ name: 'created_by_user_id' })
    createdByUser: User | null;

    @ManyToOne(() => Host, {
        nullable: true,
        onDelete: 'SET NULL',
    })
    @JoinColumn({ name: 'created_by_host_id' })
    createdByHost: Host | null;


}
