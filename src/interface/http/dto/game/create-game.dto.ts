import { Type } from 'class-transformer';
import { IsDate, IsString } from 'class-validator';

export class CreateGameDto {
  @IsString()
  name!: string;

  @IsString()
  publisher!: string;

  @Type(() => Date)
  @IsDate()
  releaseDate!: Date;

  @IsString()
  genre!: string;
}
