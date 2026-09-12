import {
  IsArray,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';
import { DockerSnapshot } from '../../../entity/snapshots/dockerSnapshot.entity';

export class HostInfoDTO {
  @IsString()
  hostname: string;

  @IsString()
  operating_system: string;

  @IsString()
  kernel: string;

  @IsString()
  architecture: string;

  @IsNumber()
  @IsNotEmpty()
  cpu_usage: number;

  @IsInt()
  @IsNotEmpty()
  memory_used: number;

  @IsInt()
  @IsNotEmpty()
  memory_total: number;

  @IsArray()
  @IsOptional()
  dockerSnapshot: DockerSnapshot;
}
