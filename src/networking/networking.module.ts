import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NetworkingService } from './networking.service';
import { NetworkingController } from './networking.controller';
import { Connection } from './entities/networking.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Connection])],
  controllers: [NetworkingController],
  providers: [NetworkingService],
  exports: [NetworkingService],
})
export class NetworkingModule {}
