import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Event } from './event.entity';

export enum RegistrationStatus {
  SIGNED_UP = 'signed_up',
  ATTENDING = 'attending',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

@Entity()
export class EventRegistration {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User)
  user: User;

  @Column()
  userId: string;

  @ManyToOne(() => Event)
  event: Event;

  @Column()
  eventId: string;

  @Column({
    type: 'enum',
    enum: RegistrationStatus,
    default: RegistrationStatus.SIGNED_UP,
  })
  status: RegistrationStatus;

  @Column({ nullable: true })
  ticketType: string;

  @Column({ nullable: true })
  qrCodeData: string; // Simulated QR data

  @Column({ default: false })
  isPaid: boolean;

  @CreateDateColumn()
  createdAt: Date;
}
