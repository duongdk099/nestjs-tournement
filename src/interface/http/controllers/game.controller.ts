import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { GameService } from '../../../application/services/game.service';
import { Public } from '../decorators/public.decorator';
import { CreateGameDto } from '../dto/game/create-game.dto';
import { AdminGuard } from '../guards/admin.guard';

@Controller('games')
export class GameController {
  constructor(private readonly gameService: GameService) {}

  @UseGuards(AdminGuard)
  @Post()
  create(@Body() dto: CreateGameDto) {
    return this.gameService.create(dto);
  }

  @Public()
  @Get()
  findAll() {
    return this.gameService.findAll();
  }
}
