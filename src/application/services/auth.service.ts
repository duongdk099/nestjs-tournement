import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { PLAYER_REPOSITORY, PlayerRepository } from '../ports/player.repository';
import { Player } from '../../domain/entities/player.entity';

export type AuthenticatedUser = {
  sub: string;
  email: string;
  username: string;
  isAdmin: boolean;
};

@Injectable()
export class AuthService {
  constructor(
    @Inject(PLAYER_REPOSITORY)
    private readonly playerRepository: PlayerRepository,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async register(payload: { username: string; email: string; password: string; avatar: string }) {
    const existing = await this.playerRepository.findByEmail(payload.email);
    if (existing) {
      throw new UnauthorizedException('Email is already in use');
    }

    const password = await bcrypt.hash(payload.password, 10);
    const player = await this.playerRepository.create({ ...payload, password });

    return this.createAuthResponse(player);
  }

  async login(payload: { email: string; password: string }) {
    const player = await this.playerRepository.findByEmail(payload.email);
    if (!player) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const validPassword = await bcrypt.compare(payload.password, player.password);
    if (!validPassword) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return this.createAuthResponse(player);
  }

  async validateJwtUser(userId: string): Promise<AuthenticatedUser | null> {
    const player = await this.playerRepository.findById(userId);
    if (!player) {
      return null;
    }

    return {
      sub: player.id,
      email: player.email,
      username: player.username,
      isAdmin: this.isAdmin(player.email),
    };
  }

  private createAuthResponse(player: Player) {
    const user: AuthenticatedUser = {
      sub: player.id,
      email: player.email,
      username: player.username,
      isAdmin: this.isAdmin(player.email),
    };

    const accessToken = this.jwtService.sign(user);

    return {
      accessToken,
      user: {
        id: player.id,
        username: player.username,
        email: player.email,
        avatar: player.avatar,
        createdAt: player.createdAt,
        isAdmin: user.isAdmin,
      },
    };
  }

  private isAdmin(email: string): boolean {
    const configured = this.configService.get<string>('ADMIN_EMAILS', '');
    const adminEmails = configured
      .split(',')
      .map((value) => value.trim().toLowerCase())
      .filter((value) => value.length > 0);

    return adminEmails.includes(email.toLowerCase());
  }
}
