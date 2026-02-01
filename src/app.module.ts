import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { EventsModule } from './events/events.module';
import { MarketplaceModule } from './marketplace/marketplace.module';
import { NetworkingModule } from './networking/networking.module';
import { AiModule } from './ai/ai.module';
import { ReportsModule } from './reports/reports.module';
import { PaymentsModule } from './payments/payments.module';
import { User } from './users/entities/user.entity';
import { Event } from './events/entities/event.entity';
import { Session } from './events/entities/session.entity';
import { MarketplaceItem } from './marketplace/entities/marketplace.entity';
import { Connection } from './networking/entities/networking.entity';
import { ExperienceItem } from './events/entities/experience-item.entity';
import { TripPlan } from './ai/entities/trip-plan.entity';
import { EventRegistration } from './events/entities/registration.entity';
import { SessionRegistration } from './events/entities/session-registration.entity';
import { Report } from './reports/entities/report.entity';
import { Payment } from './payments/entities/payment.entity';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'Seif2506#@',
      database: 'innovent',
      entities: [User, Event, Session, MarketplaceItem, Connection, ExperienceItem, TripPlan, EventRegistration, SessionRegistration, Report, Payment],
      synchronize: true,
    }),
    UsersModule,
    AuthModule,
    EventsModule,
    MarketplaceModule,
    NetworkingModule,
    AiModule,
    ReportsModule,
    PaymentsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
