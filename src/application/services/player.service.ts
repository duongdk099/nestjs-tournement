import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { PLAYER_REPOSITORY, PlayerRepository } from '../ports/player.repository';

@Injectable()
export class PlayerService {
  constructor(
    @Inject(PLAYER_REPOSITORY)
    private readonly playerRepository: PlayerRepository,
  ) {}

  async findAll() {
    const players = await this.playerRepository.findAll();
    return players.map((player) => this.toPublicPlayer(player));
  }

  async findById(id: string) {
    const player = await this.playerRepository.findById(id);
    if (!player) {
      throw new NotFoundException(`Player with id ${id} not found`);
    }

    return this.toPublicPlayer(player);
  }

  private toPublicPlayer(player: {
    id: string;
    username: string;
    email: string;
    avatar: string;
    createdAt: Date;
  }) {
    return {
      id: player.id,
      username: player.username,
      email: player.email,
      avatar: player.avatar,
      createdAt: player.createdAt,
    };
  }
}
