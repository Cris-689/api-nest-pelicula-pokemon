import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between, Like } from 'typeorm';
import { Pelicula } from './entities/pelicula.entity';

@Injectable()
export class PeliculasService {
  constructor(
    @InjectRepository(Pelicula)
    private peliculaRepository: Repository<Pelicula>,
  ) {}

  create(pelicula: Partial<Pelicula>) {
    return this.peliculaRepository.save(pelicula);
  }

  findAll() {
    return this.peliculaRepository.find();
  }

  update(id: number, data: Partial<Pelicula>) {
    return this.peliculaRepository.update(id, data);
  }

  remove(id: number) {
    return this.peliculaRepository.delete(id);
  }

  findByTitulo(titulo: string) {
    return this.peliculaRepository.find({
      where: { titulo: Like(`%${titulo}%`) }
    });
  }

  findBetweenYears(startYear: number, endYear: number) {
    return this.peliculaRepository.find({
      where: { anioSalida: Between(startYear, endYear) }
    });
  }
}