import { Type } from 'class-transformer';
import { IsDate, IsEnum, IsInt, IsString, Min } from 'class-validator';
import { TournamentStatus } from '../../../../domain/entities/tournament.entity';

export class CreateTournamentDto {
  @IsString()
  name!: string;

  @IsString()
  game!: string;

  @IsInt()
  @Min(2)
  maxPlayers!: number;

  @Type(() => Date)
  @IsDate()
  startDate!: Date;

  @IsEnum(TournamentStatus)
  status!: TournamentStatus;
}
