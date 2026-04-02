import { IsString, IsUUID } from 'class-validator';

export class SubmitMatchResultDto {
  @IsUUID()
  winnerId!: string;

  @IsString()
  score!: string;
}
