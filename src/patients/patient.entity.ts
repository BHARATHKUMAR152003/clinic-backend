import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

export enum PatientStatus {
  WAITING = 'Waiting',
  WITH_DOCTOR = 'With Doctor',
  COMPLETED = 'Completed',
}

@Entity()
export class Patient {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ type: 'int' })
  queueNumber: number;

  @Column({
    type: 'enum',
    enum: PatientStatus,
    default: PatientStatus.WAITING,
  })
  status: PatientStatus;

  @CreateDateColumn()
  arrivalTime: Date;
}