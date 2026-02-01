import { Injectable, NotFoundException, ForbiddenException, Inject, forwardRef } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../users/entities/user.entity';
import { Repository } from 'typeorm';
import { Event } from '../events/entities/event.entity';
import { Report, ReportStatus } from './entities/report.entity';
import { CreateReportDto } from './dto/create-report.dto';
import { AiService } from '../ai/ai.service';

@Injectable()
export class ReportsService {
  constructor(
    @InjectRepository(User) private usersRepo: Repository<User>,
    @InjectRepository(Event) private eventsRepo: Repository<Event>,
    @InjectRepository(Report) private reportRepo: Repository<Report>,
    private aiService: AiService
  ) {}

  // --- CRUD for Reports ---

  async create(createReportDto: CreateReportDto, userId: string, role: string) {
    const report = this.reportRepo.create({
      ...createReportDto,
      ownerId: userId,
      ownerRole: role,
      status: createReportDto.status || ReportStatus.SUBMITTED,
      isLocked: false,
      isGlobal: role === 'admin' // Admin reports are visible to everyone
    });
    return this.reportRepo.save(report);
  }

  async update(id: string, updateReportDto: any, userId: string, role: string) {
    const report = await this.findOne(id, userId, role);
    
    if (report.isLocked && role !== 'admin') {
      throw new ForbiddenException('Report is locked and cannot be modified');
    }

    Object.assign(report, updateReportDto);
    return this.reportRepo.save(report);
  }

  async lockReport(id: string, isLocked: boolean, role: string) {
    if (role !== 'admin') throw new ForbiddenException('Only admins can lock reports');
    const report = await this.reportRepo.findOne({ where: { id } });
    if (!report) throw new NotFoundException('Report not found');
    
    report.isLocked = isLocked;
    return this.reportRepo.save(report);
  }

  async findAll() {
    return this.reportRepo.find({ order: { createdAt: 'DESC' }, relations: ['owner', 'event'] });
  }


  async findMyReports(userId: string) {
    return this.reportRepo.find({
      where: [
        { ownerId: userId }, // User's own reports
        { isGlobal: true }   // Global reports created by admin
      ],
      order: { createdAt: 'DESC' },
      relations: ['event']
    });
  }

  async findOne(id: string, userId: string, role: string) {
    const report = await this.reportRepo.findOne({ where: { id }, relations: ['owner', 'event'] });
    if (!report) throw new NotFoundException('Report not found');
    
    if (role !== 'admin' && report.ownerId !== userId) {
      throw new ForbiddenException('Access denied to this report');
    }
    return report;
  }

  // --- Legacy Stats Methods ---

  async getAdminStats() {
    const totalUsers = await this.usersRepo.count();
    const totalEvents = await this.eventsRepo.count();
    
    // Mocked Revenue Data for Chart
    const revenue = [
      { name: 'Jan', value: 4000 },
      { name: 'Feb', value: 3000 },
      { name: 'Mar', value: 6000 },
      { name: 'Apr', value: 8000 },
      { name: 'May', value: 5000 },
      { name: 'Jun', value: 9000 },
    ];

    return {
      overview: {
        totalUsers,
        totalEvents,
        activeSponsors: 12,
        totalRevenue: 250000
      },
      revenueChart: revenue,
      topOrganizers: [
        { name: 'Tech Future', events: 12 },
        { name: 'Health Global', events: 8 },
        { name: 'Edu Summit', events: 5 }
      ]
    };
  }

  async getOrganizerStats(userId: string) {
    // In real app, filter by userId
    return {
      overview: {
        ticketsSold: 1250,
        totalRevenue: 45000,
        attendeeSatisfaction: 4.8
      },
      salesChart: [
        { name: 'Week 1', value: 100 },
        { name: 'Week 2', value: 300 },
        { name: 'Week 3', value: 200 },
        { name: 'Week 4', value: 650 }
      ],
      demographics: [
        { name: 'Students', value: 40 },
        { name: 'Professionals', value: 50 },
        { name: 'Executives', value: 10 }
      ]
    };
  }

  async getProviderStats(userId: string) {
    return {
      overview: {
        servicesBooked: 24,
        totalEarnings: 12000,
        pendingOrders: 3
      },
      earningsChart: [
        { name: 'Catering', value: 5000 },
        { name: 'AV Equipment', value: 3000 },
        { name: 'Staffing', value: 4000 }
      ]
    };
  }

  async getAttendeeStats(userId: string) {
    return {
      overview: {
        eventsAttended: 5,
        connectionsMade: 12,
        upcomingEvents: 2
      },
      interestMatch: [
        { name: 'Technology', value: 85 },
        { name: 'Healthcare', value: 40 },
        { name: 'Business', value: 60 }
      ]
    };
  }

  async getAiSynthesis(eventId: string, role: string) {
    if (role !== 'admin' && role !== 'organizer') {
      throw new ForbiddenException('Insufficient permissions for AI synthesis');
    }
    const reports = await this.reportRepo.find({ where: { eventId } });
    return this.aiService.synthesizeReports(eventId, reports);
  }
}
