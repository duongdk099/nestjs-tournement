import { IsEnum, IsInt, IsOptional, IsString, IsUUID, Min } from 'class-validator';
import { MatchStatus } from '../../../../domain/entities/match.entity';

export class CreateMatchDto {
  @IsUUID()
  tournamentId!: string;

  @IsUUID()
  player1Id!: string;

  @IsUUID()
  player2Id!: string;

  @IsOptional()
  @IsUUID()
  winnerId!: string | null;

  @IsString()
  score!: string;

  @IsInt()
  @Min(1)
  round!: number;

  @IsEnum(MatchStatus)
  status!: MatchStatus;
}
