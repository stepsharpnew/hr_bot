import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, UpdateDateColumn } from 'typeorm';
import { Candidate } from './candidate.entity';

@Entity('evaluations')
export class Evaluation {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Candidate, (candidate) => candidate.evaluations, { onDelete: 'CASCADE' })
  candidate: Candidate;

  @Column({ default: 'pending' })
  status: 'pending' | 'running' | 'done' | 'failed';

  @Column({ type: 'numeric', nullable: true })
  score: number | null;

  @Column({ type: 'jsonb', nullable: true })
  details: any;

  @UpdateDateColumn()
  updatedAt: Date;
}
