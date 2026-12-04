import { IsEnum, IsOptional, IsString, IsNotEmpty } from 'class-validator';
import { PushStatus } from '../../entity/push.entity';

export class PushRequest {
    @IsString()
    @IsNotEmpty()
    service: string;

    @IsOptional()
    @IsString()
    description?: string;

    @IsEnum(PushStatus)
    priority: PushStatus;
}

export class RegisterRequest{
    @IsString()
    @IsNotEmpty()
    token: string
    
}