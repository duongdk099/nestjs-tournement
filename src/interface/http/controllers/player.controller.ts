import { Controller, Get, Param } from '@nestjs/common';
import { PlayerService } from '../../../application/services/player.service';
import { TournamentService } from '../../../application/services/tournament.service';
import { Public } from '../decorators/public.decorator';
import { ParseEntityIdPipe } from '../pipes/parse-entity-id.pipe';

@Controller('players')
export class PlayerController {
  constructor(
    private readonly playerService: PlayerService,
    private readonly tournamentService: TournamentService,
  ) {}

  @Public()
  @Get()
  findAll() {
    return this.playerService.findAll();
  }

  @Public()
  @Get(':id')
  findById(@Param('id', ParseEntityIdPipe) id: string) {
    return this.playerService.findById(id);
  }

  @Public()
  @Get(':id/tournaments')
  findPlayerTournaments(@Param('id', ParseEntityIdPipe) id: string) {
    return this.tournamentService.findTournamentsForPlayer(id);
  }
}
