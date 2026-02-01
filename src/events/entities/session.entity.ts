import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Event } from './event.entity';

@Entity()
export class Session {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column({ default: 'lecture' })
  type: string; // 'workshop' | 'lecture' | 'keynote'

  @Column('text')
  description: string;

  @Column()
  startTime: Date;

  @Column()
  endTime: Date;

  @Column()
  speaker: string;

  @Column()
  location: string;

  @ManyToOne(() => Event, (event) => event.sessions)
  event: Event;
}
