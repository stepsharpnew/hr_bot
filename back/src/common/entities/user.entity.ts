import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, OneToMany } from 'typeorm';
import { Candidate } from './candidate.entity';


@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true, nullable: true })
  telegramId?: string;

  @CreateDateColumn()
  createdAt: Date;

  @OneToMany(() => Candidate, (candidate) => candidate.user)
  candidates: Candidate[];
}
