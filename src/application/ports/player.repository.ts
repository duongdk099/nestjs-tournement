import { Player } from '../../domain/entities/player.entity';

export const PLAYER_REPOSITORY = 'PLAYER_REPOSITORY';

export interface PlayerRepository {
  create(player: Partial<Player>): Promise<Player>;
  findAll(): Promise<Player[]>;
  findById(id: string): Promise<Player | null>;
  findByEmail(email: string): Promise<Player | null>;
  findByIds(ids: string[]): Promise<Player[]>;
  update(id: string, player: Partial<Player>): Promise<Player | null>;
  delete(id: string): Promise<void>;
}
