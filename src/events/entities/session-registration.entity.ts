import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Session } from './session.entity';

@Entity()
export class SessionRegistration {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User)
  user: User;

  @Column()
  userId: string;

  @ManyToOne(() => Session)
  session: Session;

  @Column()
  sessionId: string;

  @CreateDateColumn()
  createdAt: Date;
}
