import { Test, TestingModule } from '@nestjs/testing';
import { PlantSpeciesController } from './plant-species.controller.js';

describe('PlantSpeciesController', () => {
  let controller: PlantSpeciesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PlantSpeciesController],
    }).compile();

    controller = module.get<PlantSpeciesController>(PlantSpeciesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
