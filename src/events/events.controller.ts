import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Request,
  UseGuards,
  ParseUUIDPipe,
} from '@nestjs/common';
import { EventsService } from './events.service';
import { AiService } from '../ai/ai.service';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('events')
export class EventsController {
  constructor(
    private readonly eventsService: EventsService,
    private readonly aiService: AiService
  ) {}

  @Get('attendee/me')
  @UseGuards(JwtAuthGuard)
  getMyRegistrations(@Request() req) {
    return this.eventsService.getMyRegistrations(req.user.userId);
  }

  @Post()
  create(@Body() createEventDto: any) {
    return this.eventsService.create(createEventDto);
  }

  @Get()
  findAll() {
    return this.eventsService.findAll();
  }

  @Get('count')
  count() {
    return this.eventsService.count();
  }

  @Get('organizer/:id')
  findByOrganizer(@Param('id') id: string) {
    return this.eventsService.findByOrganizer(id);
  }

  @Get(':id')
  findOne(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.eventsService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateEventDto: any) {
    return this.eventsService.update(id, updateEventDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.eventsService.remove(id);
  }

  // --- Experience Hub ---
  @Post(':id/experience')
  addExperience(@Param('id') eventId: string, @Body() itemDto: any) {
    return this.eventsService.addExperienceItem(eventId, itemDto);
  }

  @Get(':id/experience')
  getExperience(@Param('id') eventId: string) {
    return this.eventsService.getExperienceItems(eventId);
  }

  @Delete('experience/:itemId')
  removeExperience(@Param('itemId') itemId: string) {
    return this.eventsService.removeExperienceItem(itemId);
  }

  @Post(':id/join')
  @UseGuards(JwtAuthGuard)
  joinEvent(@Param('id') eventId: string, @Request() req, @Body() body: { ticketType?: string }) {
    return this.eventsService.joinEvent(req.user.userId, eventId, body?.ticketType);
  }

  @Get(':id/hub')
  @UseGuards(JwtAuthGuard)
  getHubData(@Param('id') eventId: string, @Request() req) {
    return this.eventsService.getAttendeeHubData(req.user.userId, eventId);
  }

  @Get(':id/suitability')
  @UseGuards(JwtAuthGuard)
  getSuitability(@Param('id') eventId: string, @Request() req) {
    return this.aiService.analyzeEventSuitability(req.user.userId, eventId);
  }
}
