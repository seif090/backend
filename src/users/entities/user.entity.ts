import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  OneToMany,
} from 'typeorm';

export enum UserRole {
  ADMIN = 'admin',
  ORGANIZER = 'organizer',
  ATTENDEE = 'attendee',
  SPONSOR = 'sponsor',
  PROVIDER = 'provider',
}

@Entity()
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  email: string;

  @Column({ select: false })
  password: string;

  @Column()
  fullName: string;

  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.ATTENDEE,
  })
  role: UserRole;

  @Column('simple-array', { nullable: true })
  interests: string[];

  @Column('jsonb', { nullable: true })
  profileData: any; // e.g. company name, bio, job title

  @CreateDateColumn()
  createdAt: Date;
}
