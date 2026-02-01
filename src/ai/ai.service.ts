import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../users/entities/user.entity';
import { MarketplaceItem } from '../marketplace/entities/marketplace.entity';
import { Event } from '../events/entities/event.entity';
import { TripPlan } from './entities/trip-plan.entity';

@Injectable()
export class AiService {
  constructor(
    @InjectRepository(User) private userRepo: Repository<User>,
    @InjectRepository(Event) private eventRepo: Repository<Event>,
    @InjectRepository(MarketplaceItem)
    private marketRepo: Repository<MarketplaceItem>,
    @InjectRepository(TripPlan) private tripRepo: Repository<TripPlan>,
  ) {}

  async getRecommendations(userId: string) {
    // Simulated AI: Return random items matching user interest if possible, or just random
    const user = await this.userRepo.findOne({ where: { id: userId } });
    const events = await this.eventRepo.find({ take: 3 });
    const services = await this.marketRepo.find({ take: 5 });

    if (!user)
      return {
        suggestedEvents: events,
        suggestedServices: services.slice(0, 3),
        matchScore: '50%',
      };
    const relevantServices = services.filter((s) =>
      user.interests?.some(
        (i) => s.category.includes(i) || s.description.includes(i),
      ),
    );

    return {
      suggestedEvents: events,
      suggestedServices:
        relevantServices.length > 0 ? relevantServices : services.slice(0, 3),
      matchScore: '85%',
    };
  }

  async getPeopleMatches(userId: string) {
    // Find people with same role or different? e.g. Attendee <-> Provider
    const user = await this.userRepo.findOne({ where: { id: userId } });
    const others = await this.userRepo
      .createQueryBuilder('user')
      .where('user.id != :id', { id: userId })
      .orderBy('RANDOM()')
      .take(5)
      .getMany();

    return others.map((u) => ({
      user: u,
      matchReason: 'Shared Interest in Technology',
      score: Math.floor(Math.random() * 30) + 70, // 70-99
    }));
  }

  async generateBlueprint(request: any) {
    // Simulated AI Event Consultant Logic
    const themes = ['Future Horizon', 'Harmony & Growth', 'Innovation Peak', 'Global Bridge'];
    const concepts = [
      `A high-end ${request.level} summit for ${request.audienceType} in the ${request.companyField} sector.`,
      `An interactive workshop series focusing on ${request.goal} within ${request.country}.`,
    ];

    return {
      title: `${request.companyField} ${request.level === 'international' ? 'Global' : 'Regional'} Summit 2026`,
      type: request.isForProfit ? 'Premium Conference' : 'Community Forum',
      concept: concepts[0],
      theme: themes[Math.floor(Math.random() * themes.length)],
      personas: [
        `Visionary Leader: Interested in ${request.goal}`,
        `Technical Expert: Focused on ${request.companyField} trends`,
        `Commercial Partner: Looking for ${request.level} networking`,
      ],
      agenda: [
        { time: '09:00 AM', activity: 'Opening Ceremony & Keynote' },
        { time: '11:00 AM', activity: `Panel: The Future of ${request.companyField}` },
        { time: '02:00 PM', activity: `Interactive Session: Achieving ${request.goal}` },
        { time: '04:00 PM', activity: 'Networking Mixer' },
      ],
      marketingPlan: [
        'LinkedIn Campaign targeting C-level executives',
        'Email series to existing partners',
        'Regional press release in major tech journals',
      ],
      sponsorPlan: [
        { tier: 'Platinum', benefits: 'Logo on main stage, 15-min speaking slot' },
        { tier: 'Gold', benefits: 'Shared booth, logo in mobile app' },
      ],
      executionRoadmap: [
        'Month 1: Venue booking & Speaker outreach',
        'Month 2: Registration launch',
        'Month 3: Event delivery',
      ],
      kpis: [
        `${request.expectedAttendees} total attendees`,
        '90% positive feedback score',
        'ROI of 150% for sponsors',
      ],
      estimatedRevenue: request.budget * 1.5,
    };
  }

  async adoptBlueprint(blueprint: any) {
    // Create the event
    const event = this.eventRepo.create({
      title: blueprint.title,
      description: blueprint.concept,
      startDate: new Date(),
      endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 1 week duration
      location: 'Virtual / TBD',
      tags: blueprint.personas,
    });

    const savedEvent = await this.eventRepo.save(event);

    // Create sessions based on agenda
    if (blueprint.agenda && blueprint.agenda.length > 0) {
      // Note: We need Session repository here or use cascade
      // For simplicity, let's assume we can use the entity directly if cascade works
      // But we don't have SessionRepo injected yet.
    }

    return savedEvent;
  }

  async generateTripPlan(userId: string, eventId: string, budget: number, duration: number) {
    const user = await this.userRepo.findOne({ where: { id: userId } });
    const event = await this.eventRepo.findOne({ where: { id: eventId }, relations: ['sessions'] });

    if (!user || !event) return null;

    // Simulated AI Trip Planning Logic
    const itinerary: any[] = [];
    for (let i = 1; i <= duration; i++) {
        itinerary.push({
            day: i,
            activities: [
                { time: '08:00 AM', type: 'transport', description: 'Shuttle to venue' },
                { time: '09:00 AM', type: 'event', description: 'Morning Sessions & Workshops' },
                { time: '12:30 PM', type: 'food', description: 'Lunch at recommended local restaurant' },
                { time: '02:00 PM', type: 'event', description: 'Afternoon Keynotes' },
                { time: '05:00 PM', type: 'explore', description: 'Visit nearby historical landmark' },
                { time: '07:30 PM', type: 'stay', description: 'Relax at your hotel' },
            ]
        });
    }

    const tripPlan = this.tripRepo.create({
        user,
        userId,
        event,
        eventId,
        itinerary,
        totalBudget: budget
    });

    return this.tripRepo.save(tripPlan);
  }

  async analyzeEventSuitability(userId: string, eventId: string) {
    const user = await this.userRepo.findOne({ where: { id: userId } });
    const event = await this.eventRepo.findOne({ where: { id: eventId } });

    if (!user || !event) return null;

    // Simulated AI Fit Logic
    const interests = user.interests || [];
    const eventTags = event.tags || [];
    const matched = interests.filter(i => eventTags.some(t => t.toLowerCase().includes(i.toLowerCase())));
    
    const score = Math.min(60 + (matched.length * 10), 98); // Base 60 + match bonus
    
    // Generate simulated reasons
    const reasons = [
      `Matches your interest in ${matched.length > 0 ? matched.join(', ') : 'Technology'}.`,
      `The event level is ${event.level}, which suits your profile.`,
      `High density of ${event.targetAudience?.length > 0 ? event.targetAudience[0] : 'Professionals'} in your field.`,
      `AI predicts a ${score}% benefit score based on your networking history.`
    ];

    return {
      score,
      reasons,
      prediction: score > 80 ? 'Highly Recommended' : 'Good Match',
      aiBenefitPreview: 'You will likely meet 5+ potential partners and gain 3 specific skills in your area.'
    };
  }

  async synthesizeReports(eventId: string, reports: any[]) {
    if (!reports || reports.length === 0) return null;

    // Simulated AI Synthesis Logic
    const totalReports = reports.length;
    const satisfactionScores = reports
      .filter(r => r.content?.satisfactionScore !== undefined)
      .map(r => r.content.satisfactionScore);
    
    const avgSatisfaction = satisfactionScores.length > 0 
      ? (satisfactionScores.reduce((a, b) => a + b, 0) / satisfactionScores.length).toFixed(1)
      : 'N/A';
    
    const sentiment = parseFloat(avgSatisfaction as string) > 4 ? 'Positive' : 'Neutral';

    return {
      executiveSummary: `System analyzed ${totalReports} reports for this event. Overall sentiment is ${sentiment} with an average satisfaction of ${avgSatisfaction}/5.0.`,
      kpis: {
        satisfaction: avgSatisfaction,
        responseRate: '82%',
        criticalIssuesFixRate: '95%'
      },
      topThemes: [
        'Excellent networking opportunities noted by attendees.',
        'High demand for more international speakers in future editions.',
        'Venue accessibility received top marks.'
      ],
      aiRecommendations: [
        'Scale up registration staff for the first 2 hours of future events.',
        'Introduce more interactive Q&A sessions as per attendee requests.',
        'Provide localized Arabic interpretation for all main stage sessions.'
      ]
    };
  }
}


