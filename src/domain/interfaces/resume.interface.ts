export interface IResumeRepository {
  save(resume: any): Promise<any>;
  findById(id: string): Promise<any>;
  update(id: string, resume: any): Promise<any>;
}

export interface IResumeOptimizer {
  optimizeMetadata(resume: any): Promise<any>;
  optimizeKeywordDensity(resume: any, jobDescription: any): Promise<any>;
  optimizeSections(resume: any): Promise<any>;
  processNLP(resume: any, jobDescription: any): Promise<any>;
  optimizeKeywordPositioning(resume: any): Promise<any>;
}

export interface IDocumentParser {
  parseDocument(buffer: Buffer, fileType: string): Promise<string>;
  extractMetadata(buffer: Buffer, fileType: string): Promise<any>;
}