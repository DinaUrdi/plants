import { Module } from '@nestjs/common';
import { PlantSpeciesService } from './plant-species.service.js';
import { PlantSpeciesController } from './plant-species.controller.js';

@Module({
  providers: [PlantSpeciesService],
  controllers: [PlantSpeciesController]
})
export class PlantSpeciesModule {}
