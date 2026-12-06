import { Controller } from '@nestjs/common';
import { PlantSpeciesService } from './plant-species.service.js';

@Controller('plant-species')
export class PlantSpeciesController {
  constructor(private readonly plantSpeciesService: PlantSpeciesService) {}
}
