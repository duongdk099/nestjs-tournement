import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Game } from '../../domain/entities/game.entity';
import { GAME_REPOSITORY, GameRepository } from '../ports/game.repository';

@Injectable()
export class GameService {
  constructor(
    @Inject(GAME_REPOSITORY)
    private readonly gameRepository: GameRepository,
  ) {}

  create(data: Partial<Game>): Promise<Game> {
    return this.gameRepository.create(data);
  }

  findAll(): Promise<Game[]> {
    return this.gameRepository.findAll();
  }

  async findById(id: string): Promise<Game> {
    const game = await this.gameRepository.findById(id);
    if (!game) {
      throw new NotFoundException(`Game with id ${id} not found`);
    }
    return game;
  }
}
