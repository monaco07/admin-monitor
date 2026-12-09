import { Injectable } from "@nestjs/common";
import { PushRequest, RegisterRequest } from "./push.dto";
import { Push } from "../../entity/push.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { FcmDevice } from "../../entity/fcm-device.entity";
import { User } from "../../entity/auth/user.entity";
import { FirebaseService } from "./firebase.service";
import { Host } from "../../entity/host.entity";

@Injectable()
export class PushService {
    constructor(
        private firebaseService: FirebaseService,
        @InjectRepository(Push) private pushRepo: Repository<Push>,
        @InjectRepository(FcmDevice) private fcmDeviceRepo: Repository<FcmDevice>,
    ) {}

    async sendToDevice(){

    }
    async createPush(pushRequest: PushRequest, createdByUser: User | null, createdByHost: Host | null ): Promise<void> {
        

        // An Push Dienst senden (jeder kriegt Benachrichtigung, der will, da subscriber keys public sind von FCM)
        await this.firebaseService.sendToEveryone(pushRequest.service, pushRequest.description || "")
        
        const push = this.pushRepo.create({
            service: pushRequest.service,
            description: pushRequest.description,
            priority: pushRequest.priority,
            createdByHost: createdByHost || null,
            createdByUser: createdByUser || null
        })

        await this.pushRepo.save(push)
    }

    async getAllPush() {
        return await this.pushRepo.find();
    }

    async register(registerRequest: RegisterRequest, user: User) {
        // Checken ob der token schon registriert ist -> Dann lastSeenAt updaten
        // Ansonsted neu hinzufügen

        const d = this.fcmDeviceRepo.findOneBy({
            fid: registerRequest.fid,
        });
        const device = await d;
        if (!device) {
            // Kein device => Neues anlegen
            const newDevice = this.fcmDeviceRepo.create({
                fid: registerRequest.fid,
                user: user,
            });

            return await this.fcmDeviceRepo.save(newDevice);
        } else {
            // lastSeen updaten
            device.lastSeenAt = new Date();
            // entity speichern
            await this.fcmDeviceRepo.save(device);
        }
    }
}
