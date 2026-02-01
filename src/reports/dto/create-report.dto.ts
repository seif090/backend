import { IsString, IsEnum, IsOptional, IsObject, IsBoolean, IsDateString } from 'class-validator';
import { ReportType, ReportStage, ReportStatus } from '../entities/report.entity';

export class CreateReportDto {
  @IsString()
  title: string;

  @IsEnum(ReportType)
  reportType: ReportType;

  @IsObject()
  content: any;

  @IsOptional()
  @IsEnum(ReportStage)
  stage?: ReportStage;

  @IsOptional()
  @IsEnum(ReportStatus)
  status?: ReportStatus;

  @IsOptional()
  @IsDateString()
  deadline?: Date;

  @IsOptional()
  @IsString()
  eventId?: string;
}

export class UpdateReportDto {
  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsObject()
  content?: any;

  @IsOptional()
  @IsEnum(ReportStatus)
  status?: ReportStatus;

  @IsOptional()
  @IsBoolean()
  isLocked?: boolean;

  @IsOptional()
  @IsDateString()
  deadline?: Date;
}
