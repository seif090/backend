import { Controller, Get, Post, Body, Param, UseGuards, Request, Put, Patch } from '@nestjs/common';
import { ReportsService } from './reports.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { CreateReportDto, UpdateReportDto } from './dto/create-report.dto';

@Controller('reports')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ReportsController {
  constructor(private reportsService: ReportsService) {}

  // --- Report Submission System ---

  @Post()
  async createReport(@Body() createReportDto: CreateReportDto, @Request() req) {
    return this.reportsService.create(createReportDto, req.user.userId, req.user.role);
  }

  @Get()
  async getReports(@Request() req) {
    if (req.user.role === 'admin') {
      return this.reportsService.findAll();
    } else {
      return this.reportsService.findMyReports(req.user.userId);
    }
  }

  @Get(':id')
  async getReport(@Param('id') id: string, @Request() req) {
    return this.reportsService.findOne(id, req.user.userId, req.user.role);
  }

  @Put(':id')
  async updateReport(@Param('id') id: string, @Body() updateReportDto: UpdateReportDto, @Request() req) {
    return this.reportsService.update(id, updateReportDto, req.user.userId, req.user.role);
  }

  @Patch(':id/lock')
  @Roles('admin')
  async lockReport(@Param('id') id: string, @Body('isLocked') isLocked: boolean, @Request() req) {
    console.log('DEBUG lockReport roles check user:', req.user);
    return this.reportsService.lockReport(id, isLocked, req.user.role);
  }

  // --- Legacy Dashboard Stats ---
  @Get('dashboard/admin')
  @Roles('admin')
  async getAdminReport(@Request() req) {
    console.log('DEBUG getAdminReport user:', req.user);
    return this.reportsService.getAdminStats();
  }

  @Get('dashboard/organizer')
  @Roles('organizer')
  async getOrganizerReport(@Request() req) {
    return this.reportsService.getOrganizerStats(req.user.userId);
  }

  @Get('event/:eventId/ai-synthesis')
  async getAiSynthesis(@Param('eventId') eventId: string, @Request() req) {
    console.log('DEBUG getAiSynthesis user role:', req.user.role);
    return this.reportsService.getAiSynthesis(eventId, req.user.role);
  }

  @Get('dashboard/provider')
  @Roles('provider')
  async getProviderReport(@Request() req) {
    return this.reportsService.getProviderStats(req.user.userId);
  }

  @Get('dashboard/attendee')
  @Roles('attendee')
  async getAttendeeReport(@Request() req) {
    return this.reportsService.getAttendeeStats(req.user.userId);
  }
}
