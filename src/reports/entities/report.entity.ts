import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Event } from '../../events/entities/event.entity';

export enum ReportType {
  // Attendee
  EVALUATION = 'evaluation',
  TRAVEL_EXPERIENCE = 'travel_experience',
  SESSION_FEEDBACK = 'session_feedback',
  SATISFACTION = 'satisfaction',
  IMPROVEMENTS = 'improvements',
  // Organizer
  EXECUTION = 'execution',
  PERFORMANCE = 'performance',
  BUDGET = 'budget',
  ATTENDANCE = 'attendance',
  ISSUES = 'issues',
  PARTNERS = 'partners',
  // Provider
  ORDERS = 'orders',
  QUALITY = 'quality',
  OPERATIONAL = 'operational',
  PROVIDER_EVALUATION = 'provider_evaluation',
  // AI/Admin
  AI_INSIGHTS = 'ai_insights',
  COMPARATIVE = 'comparative',
  GENERIC = 'generic'
}

export enum ReportStage {
  BEFORE = 'before',
  DURING = 'during',
  AFTER = 'after'
}

export enum ReportStatus {
  DRAFT = 'draft',
  SUBMITTED = 'submitted',
  APPROVED = 'approved',
  REJECTED = 'rejected'
}

@Entity()
export class Report {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column({ type: 'jsonb', default: {} })
  content: any; // Dynamic answers based on template

  @Column({
    type: 'enum',
    enum: ReportType
  })
  reportType: ReportType;

  @Column({
    type: 'enum',
    enum: ReportStage,
    default: ReportStage.AFTER
  })
  stage: ReportStage;

  @Column({
    type: 'enum',
    enum: ReportStatus,
    default: ReportStatus.DRAFT
  })
  status: ReportStatus;

  @Column({ nullable: true })
  deadline: Date;

  @Column()
  ownerId: string;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'ownerId' })
  owner: User;

  @Column()
  ownerRole: string; // snapshot of role at time of creation

  @Column({ nullable: true })
  eventId: string;

  @ManyToOne(() => Event, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'eventId' })
  event: Event;

  @Column({ default: false })
  isLocked: boolean;

  @Column({ default: false })
  isGlobal: boolean; // Reports created by admin are visible to all users

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
