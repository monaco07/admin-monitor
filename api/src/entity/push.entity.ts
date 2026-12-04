import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

export enum PushStatus {
  HIGH = 'HIGH',
  MID = 'MID',
  LOW = 'LOW',
  INFO = 'INFO',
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
    type: 'text',
    enum: PushStatus,
    default: PushStatus.MID,
  })
  priority: PushStatus;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
