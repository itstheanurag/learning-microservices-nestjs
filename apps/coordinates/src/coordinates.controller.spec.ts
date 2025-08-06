import { Test, TestingModule } from '@nestjs/testing';
import { CoordinatesController } from './coordinates.controller';
import { CoordinatesService } from './coordinates.service';

describe('CoordinatesController', () => {
  let coordinatesController: CoordinatesController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [CoordinatesController],
      providers: [CoordinatesService],
    }).compile();

    coordinatesController = app.get<CoordinatesController>(CoordinatesController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(coordinatesController.getHello()).toBe('Hello World!');
    });
  });
});
