import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EventsService } from './events.service';
import { EventsController } from './events.controller';
import { Event } from './entities/event.entity';
import { Session } from './entities/session.entity';
import { ExperienceItem } from './entities/experience-item.entity';
import { EventRegistration } from './entities/registration.entity';
import { SessionRegistration } from './entities/session-registration.entity';
import { TripPlan } from '../ai/entities/trip-plan.entity';
import { AiModule } from '../ai/ai.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Event, Session, ExperienceItem, EventRegistration, SessionRegistration, TripPlan]),
    AiModule
  ],
  controllers: [EventsController],
  providers: [EventsService],
  exports: [EventsService, TypeOrmModule],
})
export class EventsModule {}
