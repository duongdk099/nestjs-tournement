import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MatchRepository } from '../../application/ports/match.repository';
import { Match } from '../../domain/entities/match.entity';

@Injectable()
export class MatchTypeOrmRepository implements MatchRepository {
  constructor(
    @InjectRepository(Match)
    private readonly repository: Repository<Match>,
  ) {}

  async create(matchEntity: Partial<Match>): Promise<Match> {
    const entity = this.repository.create(matchEntity);
    return this.repository.save(entity);
  }

  async createMany(matches: Partial<Match>[]): Promise<Match[]> {
    const entities = this.repository.create(matches);
    return this.repository.save(entities);
  }

  findAll(): Promise<Match[]> {
    return this.repository.find({ order: { round: 'ASC' } });
  }

  findById(id: string): Promise<Match | null> {
    return this.repository.findOne({ where: { id } });
  }

  findByTournamentId(tournamentId: string): Promise<Match[]> {
    return this.repository.find({ where: { tournamentId }, order: { round: 'ASC' } });
  }

  async update(id: string, matchEntity: Partial<Match>): Promise<Match | null> {
    await this.repository.update(id, matchEntity);
    return this.findById(id);
  }

  async delete(id: string): Promise<void> {
    await this.repository.delete(id);
  }
}
