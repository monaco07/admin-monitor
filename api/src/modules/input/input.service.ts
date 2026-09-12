import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { HostSnapshot } from '../../entity/snapshots/hostSnapshot.entity';
import { HostInfoDTO } from './dto/Input.dto';
import { Repository } from 'typeorm';
import { Host } from '../../entity/host.entity';

@Injectable()
export class InputService {
    constructor(
        @InjectRepository(HostSnapshot) private hostSnapshotRepo: Repository<HostSnapshot>,
        @InjectRepository(Host) private hostRepo: Repository<Host>
    ) {

    }

    async sendSnapshot(dto: HostInfoDTO, hostEntity: Host) {
        hostEntity.hostname = dto.hostname
        hostEntity.architecture = dto.architecture
        hostEntity.displayName = dto.hostname,
        hostEntity.kernel = dto.kernel,
        hostEntity.operatingSystem = dto.operating_system

        await this.hostRepo.save(hostEntity)

        const hostSnapshot = this.hostSnapshotRepo.create({
            dockerSnapshots: [],
            host: hostEntity,
            cpuUsage: dto.cpu_usage,
            memoryTotal: dto.memory_total,
            memoryUsed: dto.memory_used
        });
        await this.hostSnapshotRepo.save(hostSnapshot);
        return {
            "success": true
        }

    }
}
