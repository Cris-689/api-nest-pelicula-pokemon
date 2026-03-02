import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { PokemonService } from './pokemon.service';

@Controller('pokemon')
export class PokemonController {
  constructor(private readonly pokemonService: PokemonService) {}

  @Post()
  create(@Body() data: any) {
    return this.pokemonService.create(data);
  }

  @Get()
  findAll() {
    return this.pokemonService.findAll();
  }

  // localhost:3000/pokemon/filtrar/nombre?nombre=algo
  @Get('filtrar/nombre')
  buscarNombre(@Query('nombre') nombre: string) {
    return this.pokemonService.findByName(nombre);
  }
  // localhost:3000/pokemon/filtrar/tipo?tipo=algo
  @Get('filtrar/tipo')
  buscarTipo(@Query('tipo') tipo: string) {
    return this.pokemonService.findByType(tipo);
  }
  // localhost:3000/pokemon/filtrar/hp?min=algo
  @Get('filtrar/hp')
  buscarHp(@Query('min') min: string) {
    return this.pokemonService.findByHpHigherThan(+min);
  }
}