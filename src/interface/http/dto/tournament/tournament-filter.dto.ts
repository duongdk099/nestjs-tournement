import { IsEnum, IsOptional } from 'class-validator';
import { TournamentStatus } from '../../../../domain/entities/tournament.entity';

export class TournamentFilterDto {
  @IsOptional()
  @IsEnum(TournamentStatus)
  status?: TournamentStatus;
}
