import { Test, TestingModule } from '@nestjs/testing';
import { PlantSpeciesService } from './plant-species.service.js';

describe('PlantSpeciesService', () => {
  let service: PlantSpeciesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PlantSpeciesService],
    }).compile();

    service = module.get<PlantSpeciesService>(PlantSpeciesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
