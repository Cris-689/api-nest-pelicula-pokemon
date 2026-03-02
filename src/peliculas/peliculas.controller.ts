import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { PeliculasService } from './peliculas.service';


@Controller('peliculas')
export class PeliculasController {
  constructor(private readonly peliculasService: PeliculasService) {}

  @Post()
  create(@Body() data: any) {
    return this.peliculasService.create(data);
  }

  @Get()
  findAll() {
    return this.peliculasService.findAll();
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() data: any) {
    return this.peliculasService.update(+id, data);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.peliculasService.remove(+id);
  }

  // localhost:3000/peliculas/buscar/titulo?titulo=algo
  @Get('buscar/titulo')
  buscarPorTitulo(@Query('titulo') titulo: string) {
    return this.peliculasService.findByTitulo(titulo);
  }
  // localhost:3000/peliculas/buscar/rango?desde=2000&hasta=2015
  @Get('buscar/rango')
  buscarPorRango(
    @Query('desde') desde: number,
    @Query('hasta') hasta: number
  ) {
    return this.peliculasService.findBetweenYears(desde, hasta);
  }
}