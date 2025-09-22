import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, OneToMany } from 'typeorm';
import { User } from './user.entity';
import { Answer } from './answer.entity';
import { Evaluation } from './evaluation.entity';


@Entity('candidates')
export class Candidate {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, (user) => user.candidates, { nullable: true })
  user: User;

  @OneToMany(() => Answer, (answer) => answer.candidate, { cascade: true })
  answers: Answer[];

  @OneToMany(() => Evaluation, (evaluation) => evaluation.candidate)
  evaluations: Evaluation[];

  @CreateDateColumn()
  createdAt: Date;
}
