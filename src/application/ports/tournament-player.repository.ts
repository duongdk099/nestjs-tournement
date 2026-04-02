import { TournamentPlayer } from '../../domain/entities/tournament-player.entity';

export const TOURNAMENT_PLAYER_REPOSITORY = 'TOURNAMENT_PLAYER_REPOSITORY';

export interface TournamentPlayerRepository {
  create(payload: Partial<TournamentPlayer>): Promise<TournamentPlayer>;
  exists(tournamentId: string, playerId: string): Promise<boolean>;
  countByTournamentId(tournamentId: string): Promise<number>;
  findPlayerIdsByTournamentId(tournamentId: string): Promise<string[]>;
  findTournamentIdsByPlayerId(playerId: string): Promise<string[]>;
}
