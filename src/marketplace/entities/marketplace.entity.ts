import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';

@Entity()
export class MarketplaceItem {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column('text')
  description: string;

  @Column('decimal')
  price: number;

  @Column()
  category: string; // e.g., 'Transport', 'Hotel', 'Marketing'

  @Column({ default: 'service' })
  type: string; // 'service' | 'product'

  @ManyToOne(() => User) // The provider
  provider: User;

  @Column()
  providerId: string;

  @Column('jsonb', { nullable: true })
  metadata: any; // e.g. images, capacities

  @CreateDateColumn()
  createdAt: Date;
}
