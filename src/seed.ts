import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { User, UserRole } from './users/entities/user.entity';
import { Event } from './events/entities/event.entity';
import { Session } from './events/entities/session.entity';
import { MarketplaceItem } from './marketplace/entities/marketplace.entity';
import { Connection } from './networking/entities/networking.entity';
import { EventRegistration, RegistrationStatus } from './events/entities/registration.entity';
import { SessionRegistration } from './events/entities/session-registration.entity';
import { ExperienceItem } from './events/entities/experience-item.entity';
import { TripPlan } from './ai/entities/trip-plan.entity';
import { DataSource } from 'typeorm';
import { Report, ReportType, ReportStage, ReportStatus } from './reports/entities/report.entity';
import { faker } from '@faker-js/faker'; 

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const dataSource = app.get(DataSource);

  console.log('Seeding started...');

  // Repositories
  const userRepo = dataSource.getRepository(User);
  const eventRepo = dataSource.getRepository(Event);
  const sessionRepo = dataSource.getRepository(Session);
  const marketRepo = dataSource.getRepository(MarketplaceItem);
  const connRepo = dataSource.getRepository(Connection);
  const reportRepo = dataSource.getRepository(Report);
  const expRepo = dataSource.getRepository(ExperienceItem);
  const tripRepo = dataSource.getRepository(TripPlan);

  // Clear DB
  // Clear DB safely with Cascade
  const entities = dataSource.entityMetadatas;
  for (const entity of entities) {
    const repository = dataSource.getRepository(entity.name);
    await dataSource.query(`TRUNCATE TABLE "${entity.tableName}" RESTART IDENTITY CASCADE;`);
  }

  console.log('Database cleared.');

  // 1. Create Users
  const users: User[] = [];

  // Admin
  const admin = userRepo.create({
    email: 'admin@innovent.sa',
    password: 'password', // Hash in real app
    fullName: 'System Admin',
    role: UserRole.ADMIN,
    interests: ['Management'],
    profileData: { bio: 'Super user' },
  });
  users.push(await userRepo.save(admin));

  // Organizers (3)
  for (let i = 0; i < 3; i++) {
    const org = userRepo.create({
      email: `organizer${i}@innovent.sa`,
      password: 'password',
      fullName: faker.person.fullName(),
      role: UserRole.ORGANIZER,
      interests: ['Event Tech', 'Marketing'],
      profileData: { company: faker.company.name() },
    });
    users.push(await userRepo.save(org));
  }

  // Service Providers (20)
  const providers: User[] = [];
  for (let i = 0; i < 20; i++) {
    const prov = userRepo.create({
      email: `provider${i}@innovent.sa`,
      password: 'password',
      fullName: faker.person.fullName(),
      role: UserRole.PROVIDER,
      interests: ['Sales', 'Catering', 'AV'],
      profileData: {
        company: faker.company.name(),
        serviceType: faker.helpers.arrayElement([
          'Catering',
          'AV',
          'Logistics',
          'Marketing',
        ]),
      },
    });
    const saved = await userRepo.save(prov);
    users.push(saved);
    providers.push(saved);
  }

  // Attendees (60)
  const attendees: User[] = [];
  for (let i = 0; i < 60; i++) {
    const att = userRepo.create({
      email: `attendee${i}@innovent.sa`,
      password: 'password',
      fullName: faker.person.fullName(),
      role: UserRole.ATTENDEE,
      interests: faker.helpers.arrayElements(
        ['AI', 'Health', 'Finance', 'Tech', 'Art'],
        2,
      ),
      profileData: {
        jobTitle: faker.person.jobTitle(),
        company: faker.company.name(),
      },
    });
    const saved = await userRepo.save(att);
    users.push(saved);
    attendees.push(saved);
  }

  console.log(`Created ${users.length} users.`);

  // 2. Create Events
  const events: Event[] = [];

  const techEvent = eventRepo.create({
    title: 'Tech Future Saudi 2030',
    organizer: users.find(u => u.role === UserRole.ORGANIZER),
    description:
      'The biggest tech event in the region showcasing AI, Robotics, and Vision 2030 goals.',
    startDate: new Date('2026-05-10'),
    endDate: new Date('2026-05-12'),
    location: 'Riyadh Front',
    status: 'published',
    tags: ['AI', 'Vision 2030', 'Tech', 'Startup', 'Investment'],
    goals: [
      'Showcase AI innovation in KSA',
      'Bridge global investors with local startups',
      'Demonstrate Robotics in smart cities',
      'Foster international collaboration'
    ],
    targetAudience: [
      'C-Level Executives',
      'Tech Entrepreneurs',
      'Venture Capitalists',
      'AI Researchers'
    ],
    level: 'international',
    metadata: {
      sponsors: [
        { name: 'Aramco', logo: 'https://logo.clearbit.com/aramco.com', tier: 'Diamond' },
        { name: 'STC', logo: 'https://logo.clearbit.com/stc.com.sa', tier: 'Platinum' },
        { name: 'NEOM', logo: 'https://logo.clearbit.com/neom.com', tier: 'Global Partner' }
      ],
      venue: {
        highlights: ['5G coverage everywhere', 'AI Concierge', 'Smart Parking'],
        hotels: [
          { name: 'Fairmont Riyadh', dist: '5 mins walk' },
          { name: 'Hilton Riyadh', dist: '10 mins drive' }
        ]
      },
      stats: { pastAttendees: '50k+', speakersCount: 200, countries: 45 }
    },
    ticketTypes: [
      { name: 'General Access', price: 500, features: ['Exhibition access', 'Standard sessions'] },
      { name: 'VIP Pass', price: 2500, features: ['Keynotes', 'VIP Lounge', 'Gala Dinner'] },
      { name: 'Investor Pass', price: 5000, features: ['Private matching', 'Exclusive insights'] }
    ]
  });
  events.push(await eventRepo.save(techEvent));

  const healthEvent = eventRepo.create({
    title: 'Global Health Summit',
    description: 'Discussing the future of healthcare and biotech.',
    startDate: new Date('2026-06-15'),
    endDate: new Date('2026-06-17'),
    location: 'Jeddah Superdome',
    status: 'published',
    tags: ['Health', 'Biotech', 'Medicine', 'Sustainability', 'Global'],
    goals: [
      'Discuss AI in diagnostics',
      'Lowering costs for healthcare in rural areas',
      'Biotech breakthroughs in 2026'
    ],
    targetAudience: [
      'Doctors',
      'Medical Researchers',
      'Pharma Executives',
      'Ministries of Health'
    ],
    level: 'regional',
    metadata: {
      sponsors: [
        { name: 'Pfizer', logo: 'https://logo.clearbit.com/pfizer.com', tier: 'Main' },
        { name: 'WHO', logo: 'https://logo.clearbit.com/who.int', tier: 'Partner' }
      ]
    },
    ticketTypes: [
      { name: 'Professional Pass', price: 300, features: ['Workshops', 'Lectures'] },
      { name: 'Academic Pass', price: 100, features: ['Research posters access'] }
    ]
  });
  events.push(await eventRepo.save(healthEvent));

  console.log('Created Events.');

  // 3. Create Sessions for Events
  for (const evt of events) {
    for (let i = 0; i < 15; i++) {
      // 15 sessions per event
      const session = sessionRepo.create();
      session.title = `Future of AI Session ${i + 1}`;
      session.description = faker.lorem.paragraph();
      session.startTime = faker.date.future();
      session.endTime = new Date(session.startTime.getTime() + 60 * 60 * 1000);
      session.speaker = faker.person.fullName();
      session.location = `Hall ${String.fromCharCode(65 + i)}`;
      session.event = evt;
      session.type = i % 3 === 0 ? 'workshop' : i % 3 === 1 ? 'keynote' : 'lecture';
      await sessionRepo.save(session);
    }
  }

  // 4. Create Marketplace Items
  const categories = [
    'Catering',
    'AV Equipment',
    'Marketing',
    'Logistics',
    'Printing',
    'Gifts',
  ];
  for (const prov of providers) {
    for (let i = 0; i < 3; i++) {
      // 3 items per provider
      const selectedCategory = faker.helpers.arrayElement(categories);
      const item = marketRepo.create({
        title: faker.commerce.productName(),
        description: faker.commerce.productDescription(),
        price: parseFloat(faker.commerce.price({ min: 100, max: 5000 })),
        category: selectedCategory,
        type: 'service',
        provider: prov,
        providerId: prov.id,
        metadata: {
          image: `https://loremflickr.com/640/480/${selectedCategory.toLowerCase().replace(' ', ',')}`,
        },
      });
      await marketRepo.save(item);
    }
  }

  console.log('Created Marketplace items.');

  // 4a. Create Experience Items
  const expItems = [
    { type: 'stay', title: 'Ritz Carlton Riyadh', description: 'Luxury stay near venue.', price: 1500, metadata: { rating: 5, address: 'Makkah Rd' } },
    { type: 'stay', title: 'Holiday Inn Izdihar', description: 'Affordable comfort.', price: 400, metadata: { rating: 4, address: 'Airport Rd' } },
    { type: 'transport', title: 'Uber Premium Pass', description: 'Airport pickup & daily ride.', price: 100, metadata: { car: 'Lexus ES' } },
    { type: 'transport', title: 'Metro Gold Pass', description: '3-Day unlimited pass.', price: 50, metadata: { type: 'Gold Class' } },
    { type: 'explore', title: 'Diriyah Tour', description: 'Historical tour of At-Turaif.', price: 150, metadata: { duration: '3h' } },
    { type: 'food', title: 'Najd Village', description: 'Authentic Saudi cuisine dinner.', price: 200, metadata: { cuisine: 'Traditional' } }
  ];

  for (const item of expItems) {
    await expRepo.save(expRepo.create({
      ...item,
      type: item.type as any,
      event: events[0], // techEvent
      imageUrl: `https://loremflickr.com/640/480/${item.type},saudi`
    }));
  }
  console.log('Created Experience Items.');

  // 5. Create Networking Connections (150 matches)
  for (let i = 0; i < 150; i++) {
    const u1 = faker.helpers.arrayElement(attendees);
    const u2 = faker.helpers.arrayElement(attendees);
    if (u1.id !== u2.id) {
      const conn = connRepo.create({
        requesterId: u1.id,
        recipientId: u2.id,
        status: faker.helpers.arrayElement(['pending', 'accepted', 'rejected']),
      });
      await connRepo.save(conn);
    }
  }

  // 5. Create Registrations for the first attendee attendee0@innovent.sa
  const attendee0 = users.find((u) => u.email === 'attendee0@innovent.sa');
  if (attendee0) {
    const mainEvent = events[0];
    const regRepo = dataSource.getRepository(EventRegistration);
    const sRegRepo = dataSource.getRepository(SessionRegistration);

    await regRepo.save(
      regRepo.create({
        userId: attendee0.id,
        eventId: mainEvent.id,
        status: RegistrationStatus.ATTENDING,
        ticketType: 'Early Bird VIP',
        isPaid: true,
        qrCodeData: `INOVENT-QR-${mainEvent.id.slice(0, 4)}-${attendee0.id.slice(0, 4)}`,
      }),
    );

    // Join first 3 sessions
    const sessions = await sessionRepo.find({
      where: { event: { id: mainEvent.id } },
      take: 3,
    });
    for (const s of sessions) {
      await sRegRepo.save(sRegRepo.create({ userId: attendee0.id, sessionId: s.id }));
    }

    // Create Trip Plan for Attendee0
    await tripRepo.save(tripRepo.create({
      userId: attendee0.id,
      eventId: mainEvent.id,
      totalBudget: 5000,
      itinerary: [
        { day: 1, activities: [{ time: '10:00', description: 'Arrival & Check-in at Ritz', type: 'stay' }, { time: '13:00', description: 'Lunch at Najd Village', type: 'food' }] },
        { day: 2, activities: [{ time: '09:00', description: 'Tech Future Keynote', type: 'event' }, { time: '16:00', description: 'Diriyah Tour', type: 'explore' }] }
      ]
    }));
  }

  // 6. Create Sample Reports
  console.log('Creating Reports...');

  if (attendees.length > 0) {
    await reportRepo.save(reportRepo.create({
      title: 'Post-Event Satisfaction (Tech Future)',
      reportType: ReportType.SATISFACTION,
      stage: ReportStage.AFTER,
      status: ReportStatus.SUBMITTED,
      content: { satisfactionScore: 9, feedback: 'Amazing AI sessions!' },
      ownerId: attendees[0].id,
      ownerRole: 'attendee',
      eventId: techEvent.id
    }));
  }

  if (users.some(u => u.role === UserRole.ORGANIZER)) {
    const organizer = users.find(u => u.role === UserRole.ORGANIZER);
    await reportRepo.save(reportRepo.create({
      title: 'Event Execution Report',
      reportType: ReportType.EXECUTION,
      stage: ReportStage.DURING,
      status: ReportStatus.DRAFT,
      content: { budgetUsed: 50000, issuesFound: 'Minor AV glitch' },
      ownerId: organizer?.id,
      ownerRole: 'organizer',
      eventId: techEvent.id
    }));
  }

  if (providers.length > 0) {
    await reportRepo.save(reportRepo.create({
      title: 'Service Quality Assessment',
      reportType: ReportType.QUALITY,
      stage: ReportStage.AFTER,
      status: ReportStatus.APPROVED,
      content: { rating: 5, clientFeedback: 'Very professional' },
      ownerId: providers[0].id,
      ownerRole: 'provider',
      eventId: healthEvent.id
    }));
  }

  // Admin Global Report (visible to everyone)
  await reportRepo.save(reportRepo.create({
    title: 'System-Wide Event Guidelines',
    reportType: ReportType.GENERIC,
    stage: ReportStage.BEFORE,
    status: ReportStatus.APPROVED,
    content: { 
      guidelines: 'All attendees must follow event code of conduct',
      safetyProtocols: 'Emergency exits are marked clearly',
      contactInfo: 'Event support: support@innovent.sa'
    },
    ownerId: admin.id,
    ownerRole: 'admin',
    eventId: techEvent.id,
    isGlobal: true // This report will be visible to all users
  }));

  console.log('Reports created (including global admin report).');
  console.log('Seeding complete!');
  await app.close();
}

bootstrap();
