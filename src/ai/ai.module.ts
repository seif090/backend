import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AiService } from './ai.service';
import { User } from '../users/entities/user.entity';
import { Event } from '../events/entities/event.entity';
import { MarketplaceItem } from '../marketplace/entities/marketplace.entity';
import { AiConsultantController } from './ai-consultant.controller';
import { TripPlan } from './entities/trip-plan.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User, Event, MarketplaceItem, TripPlan])],
  controllers: [AiConsultantController],
  providers: [AiService],
  exports: [AiService],
})
export class AiModule {}
