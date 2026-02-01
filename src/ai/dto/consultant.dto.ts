import { IsString, IsNumber, IsOptional, IsBoolean } from 'class-validator';

export class ConsultationRequestDto {
  @IsString()
  companyField: string;

  @IsString()
  goal: string;

  @IsString()
  audienceType: string;

  @IsNumber()
  budget: number;

  @IsString()
  country: string;

  @IsNumber()
  expectedAttendees: number;

  @IsBoolean()
  isForProfit: boolean;

  @IsString()
  level: 'local' | 'regional' | 'international';
}

export class EventBlueprintDto {
  title: string;
  type: string;
  concept: string;
  theme: string;
  personas: string[];
  agenda: { time: string; activity: string }[];
  marketingPlan: string[];
  sponsorPlan: string[];
  executionRoadmap: string[];
  kpis: string[];
  estimatedRevenue: number;
}
