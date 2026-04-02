import { Tournament, TournamentStatus } from '../../domain/entities/tournament.entity';

export const TOURNAMENT_REPOSITORY = 'TOURNAMENT_REPOSITORY';

export interface TournamentRepository {
  create(tournament: Partial<Tournament>): Promise<Tournament>;
  findAll(): Promise<Tournament[]>;
  findByStatus(status: TournamentStatus): Promise<Tournament[]>;
  findById(id: string): Promise<Tournament | null>;
  findByIds(ids: string[]): Promise<Tournament[]>;
  update(id: string, tournament: Partial<Tournament>): Promise<Tournament | null>;
  delete(id: string): Promise<void>;
}
