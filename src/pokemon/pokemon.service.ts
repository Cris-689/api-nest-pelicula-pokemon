import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like, MoreThan } from 'typeorm';
import { Pokemon } from './entities/pokemon.entity';

@Injectable()
export class PokemonService {
  constructor(
    @InjectRepository(Pokemon)
    private pokemonRepo: Repository<Pokemon>,
  ) {}

  create(data: Partial<Pokemon>) {
    return this.pokemonRepo.save(data);
  }

  findAll() {
    return this.pokemonRepo.find();
  }

  // Filtro por nombre
  findByName(nombre: string) {
    return this.pokemonRepo.find({
      where: { nombre: Like(`%${nombre}%`) }
    });
  }

  // Filtro por tipo (Busca en tipo1 o tipo2)
  findByType(tipo: string) {
    return this.pokemonRepo.find({
      where: [
        { tipo1: tipo },
        { tipo2: tipo }
      ]
    });
  }

  // Filtro por vida superior a x
  findByHpHigherThan(minHp: number) {
    return this.pokemonRepo.find({
      where: { hp: MoreThan(minHp) }
    });
  }
}