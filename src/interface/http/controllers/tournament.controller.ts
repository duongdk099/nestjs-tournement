import { Body, Controller, Delete, Get, Param, Post, Put, Query } from '@nestjs/common';
import { AuthenticatedUser } from '../../../application/services/auth.service';
import { CurrentUser } from '../decorators/current-user.decorator';
import { Public } from '../decorators/public.decorator';
import { TournamentService } from '../../../application/services/tournament.service';
import { CreateTournamentDto } from '../dto/tournament/create-tournament.dto';
import { TournamentFilterDto } from '../dto/tournament/tournament-filter.dto';
import { UpdateTournamentDto } from '../dto/tournament/update-tournament.dto';
import { ParseEntityIdPipe } from '../pipes/parse-entity-id.pipe';

@Controller('tournaments')
export class TournamentController {
  constructor(private readonly tournamentService: TournamentService) {}

  @Public()
  @Get()
  findAll(@Query() query: TournamentFilterDto) {
    return this.tournamentService.findAll(query.status);
  }

  @Post()
  create(@Body() dto: CreateTournamentDto) {
    return this.tournamentService.create(dto);
  }

  @Public()
  @Get(':id')
  findById(@Param('id', ParseEntityIdPipe) id: string) {
    return this.tournamentService.findById(id);
  }

  @Put(':id')
  update(@Param('id', ParseEntityIdPipe) id: string, @Body() dto: UpdateTournamentDto) {
    return this.tournamentService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseEntityIdPipe) id: string) {
    return this.tournamentService.delete(id);
  }

  @Post(':id/join')
  join(@Param('id', ParseEntityIdPipe) id: string, @CurrentUser() user: AuthenticatedUser) {
    return this.tournamentService.joinTournament(id, user.sub);
  }
}
