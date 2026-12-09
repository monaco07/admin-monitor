import { Injectable } from "@nestjs/common";
import { readFileSync } from "node:fs";
import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getMessaging } from "firebase-admin/messaging";
import { InjectRepository } from "@nestjs/typeorm";
import { FcmDevice } from "../../entity/fcm-device.entity";
import { Repository } from "typeorm";

@Injectable()
export class FirebaseService {
    private readonly messaging;

    constructor(
        @InjectRepository(FcmDevice)
        private fcmDeviceRepo: Repository<FcmDevice>,
    ) {
        const credentialsPath =
            process.env.FIREBASE_SERVICE_ACCOUNT_PATH ?? "config/firebase.json";

        const serviceAccount = JSON.parse(
            readFileSync(credentialsPath, "utf8"),
        );

        const app =
            getApps().length > 0
                ? getApps()[0]
                : initializeApp({
                      credential: cert(serviceAccount),
                  });

        this.messaging = getMessaging(app);
    }

    async sendToDevice(fid: string, title: string, body: string) {
        return await this.messaging.send({
            fid,
            notification: {
                title,
                body,
            },
        });
    }
    async sendToEveryone(title: string, body: string) {
        // auswahl finden
        const devices: FcmDevice[] = await this.fcmDeviceRepo.find({
            select: {
                fid: true,
            },
        });

        const fids = devices.map((device) => device.fid);
        // array an FIDs
        if (fids.length === 0) return;

        for (let i = 0; i < fids.length; i += 500) {
            const batch = fids.slice(i, i + 500);

            const response = await this.messaging.sendEachForMulticast({
                fids: batch,
                notification: {
                    title,
                    body,
                },
            });

            console.log(
                `${response.successCount} erfolgreich, ${response.failureCount} fehlgeschlagen`,
            );
        }
    }
}
