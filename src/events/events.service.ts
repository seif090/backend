import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Event } from './entities/event.entity';
import { ExperienceItem } from './entities/experience-item.entity';
import { EventRegistration } from './entities/registration.entity';
import { SessionRegistration } from './entities/session-registration.entity';
import { TripPlan } from '../ai/entities/trip-plan.entity';

@Injectable()
export class EventsService {
  constructor(
    @InjectRepository(Event) private repo: Repository<Event>,
    @InjectRepository(ExperienceItem) private experienceRepo: Repository<ExperienceItem>,
    @InjectRepository(EventRegistration) private regRepo: Repository<EventRegistration>,
    @InjectRepository(SessionRegistration) private sessionRegRepo: Repository<SessionRegistration>,
    @InjectRepository(TripPlan) private tripRepo: Repository<TripPlan>,
  ) {}

  // ... (previous methods)

  async getMyRegistrations(userId: string) {
    console.log(`Fetching registrations for user: ${userId}`);
    const registrations = await this.regRepo.find({
      where: { userId },
      relations: ['event'],
    });
    console.log(`Found ${registrations.length} registrations`);
    return registrations.map(reg => ({
      ...reg,
      event: reg.event
    }));
  }

  async joinEvent(userId: string, eventId: string, ticketType: string = 'General Access') {
    console.log(`User ${userId} joining event ${eventId}`);
    const existing = await this.regRepo.findOne({ where: { userId, eventId } });
    if (existing) {
        console.log('Registration already exists');
        return existing;
    }
    
    const reg = this.regRepo.create({
      userId,
      eventId,
      ticketType,
      qrCodeData: `INOVENT-QR-${eventId.slice(0,4)}-${userId.slice(0,4)}`,
      isPaid: true,
      status: 'attending' as any, // Using string 'attending' which maps to enum
    });
    return this.regRepo.save(reg);
  }

  async getAttendeeHubData(userId: string, eventId: string) {
    const registration = await this.regRepo.findOne({ where: { userId, eventId } });
    const event = await this.repo.findOne({ where: { id: eventId }, relations: ['sessions'] });
    const mySessions = await this.sessionRegRepo.find({ where: { userId, session: { event: { id: eventId } } }, relations: ['session'] });
    const tripPlan = await this.tripRepo.findOne({ where: { userId, eventId } });
    
    return {
      registration,
      event,
      mySessions: mySessions.map(ms => ms.session),
      tripPlan
    };
  }

  create(createEventDto: any) {
    return this.repo.save(createEventDto);
  }

  findAll() {
    return this.repo.find({ relations: ['sessions'] });
  }

  count() {
    return this.repo.count();
  }

  findByOrganizer(organizerId: string) {
    return this.repo.find({ where: { organizer: { id: organizerId } }, relations: ['sessions'] });
  }

  findOne(id: string) {
    return this.repo.findOne({ where: { id }, relations: ['sessions'] });
  }

  update(id: string, updateEventDto: any) {
    return this.repo.update(id, updateEventDto);
  }

  remove(id: string) {
    return this.repo.delete(id);
  }

  // --- Experience Hub ---
  async addExperienceItem(eventId: string, itemDto: any) {
    const event = await this.repo.findOne({ where: { id: eventId } });
    if (!event) return null;
    const item = this.experienceRepo.create({ ...itemDto, event });
    return this.experienceRepo.save(item);
  }

  async getExperienceItems(eventId: string) {
    return this.experienceRepo.find({ where: { event: { id: eventId } } });
  }

  async removeExperienceItem(itemId: string) {
    return this.experienceRepo.delete(itemId);
  }
}
