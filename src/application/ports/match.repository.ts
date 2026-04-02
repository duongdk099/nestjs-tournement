import { Match } from '../../domain/entities/match.entity';

export const MATCH_REPOSITORY = 'MATCH_REPOSITORY';

export interface MatchRepository {
  create(matchEntity: Partial<Match>): Promise<Match>;
  createMany(matches: Partial<Match>[]): Promise<Match[]>;
  findAll(): Promise<Match[]>;
  findById(id: string): Promise<Match | null>;
  findByTournamentId(tournamentId: string): Promise<Match[]>;
  update(id: string, matchEntity: Partial<Match>): Promise<Match | null>;
  delete(id: string): Promise<void>;
}
