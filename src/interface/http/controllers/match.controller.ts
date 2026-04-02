import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { MatchService } from '../../../application/services/match.service';
import { Public } from '../decorators/public.decorator';
import { SubmitMatchResultDto } from '../dto/match/submit-match-result.dto';
import { ParseEntityIdPipe } from '../pipes/parse-entity-id.pipe';

@Controller()
export class MatchController {
  constructor(private readonly matchService: MatchService) {}

  @Public()
  @Get('tournaments/:id/matches')
  findTournamentMatches(@Param('id', ParseEntityIdPipe) id: string) {
    return this.matchService.findByTournamentId(id);
  }

  @Post('matches/:id/result')
  submitResult(@Param('id', ParseEntityIdPipe) id: string, @Body() dto: SubmitMatchResultDto) {
    return this.matchService.submitResult(id, dto);
  }
}
