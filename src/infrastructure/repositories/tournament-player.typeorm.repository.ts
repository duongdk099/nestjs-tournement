import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TournamentPlayerRepository } from '../../application/ports/tournament-player.repository';
import { TournamentPlayer } from '../../domain/entities/tournament-player.entity';

@Injectable()
export class TournamentPlayerTypeOrmRepository implements TournamentPlayerRepository {
  constructor(
    @InjectRepository(TournamentPlayer)
    private readonly repository: Repository<TournamentPlayer>,
  ) {}

  async create(payload: Partial<TournamentPlayer>): Promise<TournamentPlayer> {
    const entity = this.repository.create(payload);
    return this.repository.save(entity);
  }

  async exists(tournamentId: string, playerId: string): Promise<boolean> {
    const count = await this.repository.count({ where: { tournamentId, playerId } });
    return count > 0;
  }

  countByTournamentId(tournamentId: string): Promise<number> {
    return this.repository.count({ where: { tournamentId } });
  }

  async findPlayerIdsByTournamentId(tournamentId: string): Promise<string[]> {
    const records = await this.repository.find({
      where: { tournamentId },
      select: { playerId: true },
      order: { createdAt: 'ASC' },
    });

    return records.map((record) => record.playerId);
  }

  async findTournamentIdsByPlayerId(playerId: string): Promise<string[]> {
    const records = await this.repository.find({
      where: { playerId },
      select: { tournamentId: true },
      order: { createdAt: 'DESC' },
    });

    return records.map((record) => record.tournamentId);
  }
}
