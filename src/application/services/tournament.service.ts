import { BadRequestException, ForbiddenException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { MatchStatus } from '../../domain/entities/match.entity';
import { Tournament, TournamentStatus } from '../../domain/entities/tournament.entity';
import { MATCH_REPOSITORY, MatchRepository } from '../ports/match.repository';
import { PLAYER_REPOSITORY, PlayerRepository } from '../ports/player.repository';
import {
  TOURNAMENT_PLAYER_REPOSITORY,
  TournamentPlayerRepository,
} from '../ports/tournament-player.repository';
import { TOURNAMENT_REPOSITORY, TournamentRepository } from '../ports/tournament.repository';

@Injectable()
export class TournamentService {
  constructor(
    @Inject(TOURNAMENT_REPOSITORY)
    private readonly tournamentRepository: TournamentRepository,
    @Inject(TOURNAMENT_PLAYER_REPOSITORY)
    private readonly tournamentPlayerRepository: TournamentPlayerRepository,
    @Inject(MATCH_REPOSITORY)
    private readonly matchRepository: MatchRepository,
    @Inject(PLAYER_REPOSITORY)
    private readonly playerRepository: PlayerRepository,
  ) {}

  create(data: Partial<Tournament>): Promise<Tournament> {
    return this.tournamentRepository.create(data);
  }

  findAll(status?: TournamentStatus): Promise<Tournament[]> {
    if (status) {
      return this.tournamentRepository.findByStatus(status);
    }

    return this.tournamentRepository.findAll();
  }

  async findById(id: string): Promise<Tournament> {
    const tournament = await this.tournamentRepository.findById(id);
    if (!tournament) {
      throw new NotFoundException(`Tournament with id ${id} not found`);
    }
    return tournament;
  }

  async update(id: string, data: Partial<Tournament>): Promise<Tournament> {
    const current = await this.findById(id);
    const updated = await this.tournamentRepository.update(id, data);
    if (!updated) {
      throw new NotFoundException(`Tournament with id ${id} not found`);
    }

    const movedToInProgress =
      current.status !== TournamentStatus.IN_PROGRESS && updated.status === TournamentStatus.IN_PROGRESS;

    if (movedToInProgress) {
      await this.generateRoundRobinMatches(updated.id);
    }

    return updated;
  }

  async delete(id: string): Promise<void> {
    await this.findById(id);
    await this.tournamentRepository.delete(id);
  }

  async joinTournament(tournamentId: string, playerId: string): Promise<{ tournamentId: string; playerId: string }> {
    const tournament = await this.findById(tournamentId);
    const player = await this.playerRepository.findById(playerId);

    if (!player) {
      throw new NotFoundException(`Player with id ${playerId} not found`);
    }

    if (tournament.status !== TournamentStatus.PENDING) {
      throw new ForbiddenException('Players can only join tournaments in pending status');
    }

    const alreadyJoined = await this.tournamentPlayerRepository.exists(tournamentId, playerId);
    if (alreadyJoined) {
      throw new BadRequestException('Player already joined this tournament');
    }

    const currentCount = await this.tournamentPlayerRepository.countByTournamentId(tournamentId);
    if (currentCount >= tournament.maxPlayers) {
      throw new BadRequestException('Tournament is full');
    }

    await this.tournamentPlayerRepository.create({ tournamentId, playerId });

    return { tournamentId, playerId };
  }

  async findTournamentsForPlayer(playerId: string): Promise<Tournament[]> {
    const player = await this.playerRepository.findById(playerId);
    if (!player) {
      throw new NotFoundException(`Player with id ${playerId} not found`);
    }

    const tournamentIds = await this.tournamentPlayerRepository.findTournamentIdsByPlayerId(playerId);
    if (tournamentIds.length === 0) {
      return [];
    }

    return this.tournamentRepository.findByIds(tournamentIds);
  }

  private async generateRoundRobinMatches(tournamentId: string): Promise<void> {
    const playerIds = await this.tournamentPlayerRepository.findPlayerIdsByTournamentId(tournamentId);

    if (playerIds.length < 2) {
      throw new BadRequestException('At least 2 players are required to start a tournament');
    }

    const existingMatches = await this.matchRepository.findByTournamentId(tournamentId);
    if (existingMatches.length > 0) {
      return;
    }

    const pairs = this.buildRoundRobinPairs(playerIds);

    await this.matchRepository.createMany(
      pairs.map((pair) => ({
        tournamentId,
        player1Id: pair.player1Id,
        player2Id: pair.player2Id,
        winnerId: null,
        score: '0-0',
        round: pair.round,
        status: MatchStatus.PENDING,
      })),
    );
  }

  private buildRoundRobinPairs(playerIds: string[]): Array<{ player1Id: string; player2Id: string; round: number }> {
    const participants = [...playerIds];

    if (participants.length % 2 !== 0) {
      participants.push('BYE');
    }

    const total = participants.length;
    const rounds = total - 1;
    const half = total / 2;
    const pairs: Array<{ player1Id: string; player2Id: string; round: number }> = [];

    const rotation = [...participants];

    for (let round = 1; round <= rounds; round += 1) {
      for (let i = 0; i < half; i += 1) {
        const home = rotation[i];
        const away = rotation[total - 1 - i];

        if (home === 'BYE' || away === 'BYE') {
          continue;
        }

        pairs.push({ player1Id: home, player2Id: away, round });
      }

      const fixed = rotation[0];
      const rest = rotation.slice(1);
      rest.unshift(rest.pop() as string);
      rotation.splice(0, rotation.length, fixed, ...rest);
    }

    return pairs;
  }
}
