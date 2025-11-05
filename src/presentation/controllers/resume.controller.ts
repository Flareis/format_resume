import { Controller, Post, Body, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiTags, ApiOperation, ApiConsumes, ApiBody } from '@nestjs/swagger';
import { ResumeOptimizationService } from '../../application/services/resume-optimization.service';

@ApiTags('Resume Optimization')
@Controller('resume')
export class ResumeController {
  constructor(private readonly optimizationService: ResumeOptimizationService) {}

  @Post('optimize')
  @UseInterceptors(FileInterceptor('resume'))
  @ApiOperation({ summary: 'Otimiza um currículo baseado na descrição da vaga' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        resume: {
          type: 'string',
          format: 'binary',
        },
        jobDescription: {
          type: 'string',
        },
      },
    },
  })
  async optimizeResume(
    @UploadedFile() file: Express.Multer.File,
    @Body('jobDescription') jobDescription: string,
  ) {
    let resume = await this.parseResume(file);
    
    // Aplicar as 5 regras de otimização
    resume = await this.optimizationService.optimizeMetadata(resume);
    resume = await this.optimizationService.optimizeKeywordDensity(resume, { content: jobDescription });
    resume = await this.optimizationService.optimizeSections(resume);
    resume = await this.optimizationService.processNLP(resume, { content: jobDescription });
    resume = await this.optimizationService.optimizeKeywordPositioning(resume);

    return resume;
  }

  private async parseResume(file: Express.Multer.File): Promise<any> {
    // Implementar parser de documento
    return {};
  }
}