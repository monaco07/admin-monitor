import { PushStatus } from "../../entity/push.entity"

export interface PushRequest {
    service: string,
    description: string | undefined
    status: PushStatus
}