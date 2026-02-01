import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  OneToMany,
  ManyToOne
} from 'typeorm';
import { Session } from './session.entity';
import { User } from '../../users/entities/user.entity';

@Entity()
export class Event {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column('text')
  description: string;

  @Column()
  startDate: Date;

  @Column()
  endDate: Date;

  @Column()
  location: string;

  @Column({ default: 'published' })
  status: string;

  @ManyToOne(() => User)
  organizer: User;

  @OneToMany(() => Session, (session) => session.event, { cascade: true })
  sessions: Session[];

  @Column('simple-array', { nullable: true })
  tags: string[];

  @Column('simple-array', { nullable: true })
  goals: string[];

  @Column('simple-array', { nullable: true })
  targetAudience: string[];

  @Column({ default: 'local' })
  level: string; // 'local' | 'regional' | 'international'

  @Column('jsonb', { nullable: true })
  metadata: any; // sponsors, partners, nearby highlights, entry policies

  @Column('jsonb', { nullable: true })
  ticketTypes: any; // price tiers, availability, status

  @CreateDateColumn()
  createdAt: Date;
}
