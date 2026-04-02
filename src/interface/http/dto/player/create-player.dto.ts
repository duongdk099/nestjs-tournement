import { IsEmail, IsString, IsUrl, MinLength } from 'class-validator';

export class CreatePlayerDto {
  @IsString()
  username!: string;

  @IsEmail()
  email!: string;

  @IsString()
  @MinLength(8)
  password!: string;

  @IsUrl()
  avatar!: string;
}
