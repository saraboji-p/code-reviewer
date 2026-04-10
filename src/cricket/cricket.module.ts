import { Module } from '@nestjs/common';
import { CricketService } from './cricket.service';
import { CricketController } from './cricket.controller';

@Module({
  controllers: [CricketController],
  providers: [CricketService],
})
export class CricketModule {}
