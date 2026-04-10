import { Controller, Get, Res } from '@nestjs/common';
import type { Response } from 'express';
import { CricketService } from './cricket.service';


@Controller('cricket')
export class CricketController {
  constructor(private readonly cricketService: CricketService) {}

  @Get()
  getHomePage(@Res() res: Response) {
    res.redirect('/');
  }


  @Get('api/matches')
  getAllMatches() {
    return this.cricketService.getAllMatches();
  }

  @Get('api/live')
  getLiveMatches() {
    return this.cricketService.getLiveMatchSummaries();
  }
}
