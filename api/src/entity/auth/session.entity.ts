import {
    Column,
    CreateDateColumn,
    Entity,
    ManyToOne,
    PrimaryGeneratedColumn,
    UpdateDateColumn,
} from "typeorm";
import { User } from "./user.entity";

@Entity()
export class SessionToken {
    @PrimaryGeneratedColumn({ type: "integer" })
    id: number;

    @Column({ type: "text", unique: true })
    tokenHash: string;

    @ManyToOne(() => User, (user) => user.sessions, {
        onDelete: "CASCADE",
        nullable: false,
    })
    user: User;

    @Column({ type: "boolean", default: false })
    isRevoked: boolean;

    @Column({ type: "datetime" })
    expiresAt: Date;

    @CreateDateColumn({ type: "datetime" })
    createdAt: Date;

    @UpdateDateColumn({ type: "datetime" })
    updatedAt: Date;
}
