import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { PlayerRepository } from '../../application/ports/player.repository';
import { Player } from '../../domain/entities/player.entity';

@Injectable()
export class PlayerTypeOrmRepository implements PlayerRepository {
  constructor(
    @InjectRepository(Player)
    private readonly repository: Repository<Player>,
  ) {}

  async create(player: Partial<Player>): Promise<Player> {
    const entity = this.repository.create(player);
    return this.repository.save(entity);
  }

  findAll(): Promise<Player[]> {
    return this.repository.find({ order: { createdAt: 'DESC' } });
  }

  findById(id: string): Promise<Player | null> {
    return this.repository.findOne({ where: { id } });
  }

  findByEmail(email: string): Promise<Player | null> {
    return this.repository.findOne({ where: { email } });
  }

  findByIds(ids: string[]): Promise<Player[]> {
    if (ids.length === 0) {
      return Promise.resolve([]);
    }

    return this.repository.find({ where: { id: In(ids) } });
  }

  async update(id: string, player: Partial<Player>): Promise<Player | null> {
    await this.repository.update(id, player);
    return this.findById(id);
  }

  async delete(id: string): Promise<void> {
    await this.repository.delete(id);
  }
}
