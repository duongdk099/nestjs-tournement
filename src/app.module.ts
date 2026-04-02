import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { APP_GUARD } from '@nestjs/core';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StringValue } from 'ms';
import { Tournament } from './domain/entities/tournament.entity';
import { Player } from './domain/entities/player.entity';
import { Match } from './domain/entities/match.entity';
import { Game } from './domain/entities/game.entity';
import { TournamentPlayer } from './domain/entities/tournament-player.entity';
import { AuthController } from './interface/http/controllers/auth.controller';
import { TournamentController } from './interface/http/controllers/tournament.controller';
import { PlayerController } from './interface/http/controllers/player.controller';
import { MatchController } from './interface/http/controllers/match.controller';
import { GameController } from './interface/http/controllers/game.controller';
import { AuthService } from './application/services/auth.service';
import { TournamentService } from './application/services/tournament.service';
import { PlayerService } from './application/services/player.service';
import { MatchService } from './application/services/match.service';
import { GameService } from './application/services/game.service';
import { TOURNAMENT_REPOSITORY } from './application/ports/tournament.repository';
import { PLAYER_REPOSITORY } from './application/ports/player.repository';
import { MATCH_REPOSITORY } from './application/ports/match.repository';
import { GAME_REPOSITORY } from './application/ports/game.repository';
import { TOURNAMENT_PLAYER_REPOSITORY } from './application/ports/tournament-player.repository';
import { TournamentTypeOrmRepository } from './infrastructure/repositories/tournament.typeorm.repository';
import { PlayerTypeOrmRepository } from './infrastructure/repositories/player.typeorm.repository';
import { MatchTypeOrmRepository } from './infrastructure/repositories/match.typeorm.repository';
import { GameTypeOrmRepository } from './infrastructure/repositories/game.typeorm.repository';
import { TournamentPlayerTypeOrmRepository } from './infrastructure/repositories/tournament-player.typeorm.repository';
import { JwtAuthGuard } from './interface/http/guards/jwt-auth.guard';
import { JwtStrategy } from './interface/http/strategies/jwt.strategy';
import { AdminGuard } from './interface/http/guards/admin.guard';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'sqlite',
        database: configService.get<string>('DB_PATH', 'database.sqlite'),
        entities: [Tournament, Player, Match, Game, TournamentPlayer],
        synchronize: configService.get<string>('TYPEORM_SYNC', 'true') === 'true',
      }),
    }),
    TypeOrmModule.forFeature([Tournament, Player, Match, Game, TournamentPlayer]),
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET', 'change_this_secret'),
        signOptions: {
          expiresIn: configService.get<string>('JWT_EXPIRES_IN', '1d') as StringValue,
        },
      }),
    }),
  ],
  controllers: [AuthController, TournamentController, PlayerController, MatchController, GameController],
  providers: [
    AuthService,
    TournamentService,
    PlayerService,
    MatchService,
    GameService,
    TournamentTypeOrmRepository,
    PlayerTypeOrmRepository,
    MatchTypeOrmRepository,
    GameTypeOrmRepository,
    TournamentPlayerTypeOrmRepository,
    JwtStrategy,
    AdminGuard,
    { provide: TOURNAMENT_REPOSITORY, useExisting: TournamentTypeOrmRepository },
    { provide: PLAYER_REPOSITORY, useExisting: PlayerTypeOrmRepository },
    { provide: MATCH_REPOSITORY, useExisting: MatchTypeOrmRepository },
    { provide: GAME_REPOSITORY, useExisting: GameTypeOrmRepository },
    { provide: TOURNAMENT_PLAYER_REPOSITORY, useExisting: TournamentPlayerTypeOrmRepository },
    { provide: APP_GUARD, useClass: JwtAuthGuard },
  ],
})
export class AppModule {}
