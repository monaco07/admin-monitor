import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { SessionToken } from "./session.entity";
import { FcmDevice } from "../fcm-device.entity";

@Entity()
export class User {
    @PrimaryGeneratedColumn({ type: "integer" })
    id: number;

    @Column({ type: "text", unique: true })
    username: string;

    @Column({ type: "text" })
    passwordHash: string;

    @OneToMany(() => SessionToken, (sessionToken) => sessionToken.user, {
        cascade: true,
    })
    sessions: SessionToken[];

    @OneToMany(() => FcmDevice, (device) => device.user)
    fcmDevices: FcmDevice[];
}
