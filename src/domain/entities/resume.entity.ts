import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('resumes')
export class Resume {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'text' })
  content: string;

  @Column({ type: 'json' })
  metadata: {
    title?: string;
    author?: string;
    keywords?: string[];
    description?: string;
    category?: string;
  };

  @Column({ type: 'text', array: true })
  sections: string[];

  @Column({ type: 'json' })
  keywordDensity: {
    [key: string]: number;
  };

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}