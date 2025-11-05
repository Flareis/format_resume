import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ResumeController } from './presentation/controllers/resume.controller';
import { ResumeOptimizationService } from './application/services/resume-optimization.service';
import { Resume } from './domain/entities/resume.entity';
import { JobDescription } from './domain/entities/job-description.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Resume, JobDescription]),
  ],
  controllers: [ResumeController],
  providers: [ResumeOptimizationService],
})
export class ResumeModule {}