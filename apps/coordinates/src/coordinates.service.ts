import { Injectable } from '@nestjs/common';

@Injectable()
export class CoordinatesService {
  getHello(): string {
    return 'Hello World!';
  }
}
