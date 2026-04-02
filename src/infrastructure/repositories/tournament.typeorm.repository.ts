import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { TournamentRepository } from '../../application/ports/tournament.repository';
import { Tournament, TournamentStatus } from '../../domain/entities/tournament.entity';

@Injectable()
export class TournamentTypeOrmRepository implements TournamentRepository {
  constructor(
    @InjectRepository(Tournament)
    private readonly repository: Repository<Tournament>,
  ) {}

  async create(tournament: Partial<Tournament>): Promise<Tournament> {
    const entity = this.repository.create(tournament);
    return this.repository.save(entity);
  }

  findAll(): Promise<Tournament[]> {
    return this.repository.find({ order: { createdAt: 'DESC' } });
  }

  findByStatus(status: TournamentStatus): Promise<Tournament[]> {
    return this.repository.find({ where: { status }, order: { createdAt: 'DESC' } });
  }

  findById(id: string): Promise<Tournament | null> {
    return this.repository.findOne({ where: { id } });
  }

  findByIds(ids: string[]): Promise<Tournament[]> {
    if (ids.length === 0) {
      return Promise.resolve([]);
    }

    return this.repository.find({ where: { id: In(ids) }, order: { createdAt: 'DESC' } });
  }

  async update(id: string, tournament: Partial<Tournament>): Promise<Tournament | null> {
    await this.repository.update(id, tournament);
    return this.findById(id);
  }

  async delete(id: string): Promise<void> {
    await this.repository.delete(id);
  }
}
