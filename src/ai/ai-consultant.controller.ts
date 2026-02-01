import { Controller, Post, Body, UseGuards, Request } from '@nestjs/common';
import { AiService } from './ai.service';
import { ConsultationRequestDto } from './dto/consultant.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('ai/consultant')
@UseGuards(JwtAuthGuard)
export class AiConsultantController {
  constructor(private readonly aiService: AiService) {}

  @Post('consult')
  async consult(@Body() request: ConsultationRequestDto) {
    return this.aiService.generateBlueprint(request);
  }

  @Post('adopt')
  async adopt(@Body() blueprint: any) {
    return this.aiService.adoptBlueprint(blueprint);
  }

  @Post('plan-trip')
  async planTrip(@Body() data: { eventId: string; budget: number; duration: number }, @Request() req) {
    return this.aiService.generateTripPlan(req.user.userId, data.eventId, data.budget, data.duration);
  }
}
