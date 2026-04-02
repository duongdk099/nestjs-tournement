import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, Unique } from 'typeorm';

@Entity({ name: 'tournament_players' })
@Unique(['tournamentId', 'playerId'])
export class TournamentPlayer {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 36 })
  tournamentId!: string;

  @Column({ type: 'varchar', length: 36 })
  playerId!: string;

  @CreateDateColumn({ type: 'datetime' })
  createdAt!: Date;
}
