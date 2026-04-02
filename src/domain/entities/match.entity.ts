import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

export enum MatchStatus {
  PENDING = 'pending',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
}

@Entity({ name: 'matches' })
export class Match {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 36 })
  tournamentId!: string;

  @Column({ type: 'varchar', length: 36 })
  player1Id!: string;

  @Column({ type: 'varchar', length: 36 })
  player2Id!: string;

  @Column({ type: 'varchar', length: 36, nullable: true })
  winnerId!: string | null;

  @Column({ type: 'varchar', length: 50 })
  score!: string;

  @Column({ type: 'int' })
  round!: number;

  @Column({ type: 'simple-enum', enum: MatchStatus, default: MatchStatus.PENDING })
  status!: MatchStatus;
}
