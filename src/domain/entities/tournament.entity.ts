import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

export enum TournamentStatus {
  PENDING = 'pending',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
}

@Entity({ name: 'tournaments' })
export class Tournament {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 255 })
  name!: string;

  @Column({ type: 'varchar', length: 255 })
  game!: string;

  @Column({ type: 'int' })
  maxPlayers!: number;

  @Column({ type: 'datetime' })
  startDate!: Date;

  @Column({ type: 'simple-enum', enum: TournamentStatus, default: TournamentStatus.PENDING })
  status!: TournamentStatus;

  @CreateDateColumn({ type: 'datetime' })
  createdAt!: Date;
}
