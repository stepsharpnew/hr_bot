import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { Candidate } from './candidate.entity';

@Entity('answers')
export class Answer {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Candidate, (candidate) => candidate.answers, { onDelete: 'CASCADE' })
  candidate: Candidate;

  @Column()
  questionKey: string;

  @Column('text')
  answerText: string;

  @CreateDateColumn()
  createdAt: Date;
}
