import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
} from 'typeorm';
import { Event } from './event.entity';

export enum ExperienceType {
  STAY = 'stay',
  TRANSPORT = 'transport',
  EXPLORE = 'explore',
  ACTIVITY = 'activity',
  FOOD = 'food',
}

@Entity()
export class ExperienceItem {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    type: 'enum',
    enum: ExperienceType,
  })
  type: ExperienceType;

  @Column()
  title: string;

  @Column('text')
  description: string;

  @Column({ nullable: true })
  location: string;

  @Column({ type: 'float', nullable: true })
  estimatedPrice: number;

  @Column({ nullable: true })
  imageUrl: string;

  @Column({ nullable: true })
  externalLink: string;

  @ManyToOne(() => Event)
  event: Event;

  @CreateDateColumn()
  createdAt: Date;
}
