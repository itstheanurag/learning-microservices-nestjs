import { Controller, Get } from '@nestjs/common';
import { CoordinatesService } from './coordinates.service';

@Controller()
export class CoordinatesController {
  constructor(private readonly coordinatesService: CoordinatesService) {}

  @Get()
  getHello(): string {
    return this.coordinatesService.getHello();
  }
}
