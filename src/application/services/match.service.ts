import { BadRequestException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Match, MatchStatus } from '../../domain/entities/match.entity';
import { MATCH_REPOSITORY, MatchRepository } from '../ports/match.repository';

@Injectable()
export class MatchService {
  constructor(
    @Inject(MATCH_REPOSITORY)
    private readonly matchRepository: MatchRepository,
  ) {}

  findByTournamentId(tournamentId: string): Promise<Match[]> {
    return this.matchRepository.findByTournamentId(tournamentId);
  }

  async submitResult(id: string, payload: { score: string; winnerId: string }): Promise<Match> {
    const matchEntity = await this.matchRepository.findById(id);
    if (!matchEntity) {
      throw new NotFoundException(`Match with id ${id} not found`);
    }

    const winnerIsParticipant =
      payload.winnerId === matchEntity.player1Id || payload.winnerId === matchEntity.player2Id;

    if (!winnerIsParticipant) {
      throw new BadRequestException('winnerId must be one of the match participants');
    }

    const updated = await this.matchRepository.update(id, {
      score: payload.score,
      winnerId: payload.winnerId,
      status: MatchStatus.COMPLETED,
    });

    if (!updated) {
      throw new NotFoundException(`Match with id ${id} not found`);
    }

    return updated;
  }
}
