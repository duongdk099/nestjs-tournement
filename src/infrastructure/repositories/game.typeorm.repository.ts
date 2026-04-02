import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { GameRepository } from '../../application/ports/game.repository';
import { Game } from '../../domain/entities/game.entity';

@Injectable()
export class GameTypeOrmRepository implements GameRepository {
  constructor(
    @InjectRepository(Game)
    private readonly repository: Repository<Game>,
  ) {}

  async create(game: Partial<Game>): Promise<Game> {
    const entity = this.repository.create(game);
    return this.repository.save(entity);
  }

  findAll(): Promise<Game[]> {
    return this.repository.find({ order: { name: 'ASC' } });
  }

  findById(id: string): Promise<Game | null> {
    return this.repository.findOne({ where: { id } });
  }

  async update(id: string, game: Partial<Game>): Promise<Game | null> {
    await this.repository.update(id, game);
    return this.findById(id);
  }

  async delete(id: string): Promise<void> {
    await this.repository.delete(id);
  }
}
