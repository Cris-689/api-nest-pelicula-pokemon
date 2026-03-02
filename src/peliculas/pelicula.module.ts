import { Module } from '@nestjs/common';
import { PeliculaService } from './peliculas.service';
import { PeliculaController } from './peliculas.controller';

@Module({
  controllers: [PeliculaController],
  providers: [PeliculaService],
})
export class PeliculaModule {}
