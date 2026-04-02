import { Game } from '../../domain/entities/game.entity';

export const GAME_REPOSITORY = 'GAME_REPOSITORY';

export interface GameRepository {
  create(game: Partial<Game>): Promise<Game>;
  findAll(): Promise<Game[]>;
  findById(id: string): Promise<Game | null>;
  update(id: string, game: Partial<Game>): Promise<Game | null>;
  delete(id: string): Promise<void>;
}
