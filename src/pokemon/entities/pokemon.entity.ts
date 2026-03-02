import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity()
export class Pokemon {
  @PrimaryColumn()
  numeroPokedex: number;

  @Column()
  nombre: string;

  @Column()
  tipo1: string;

  @Column({ nullable: true }) // Opcional
  tipo2: string;

  @Column()
  hp: number;

  @Column()
  atk: number;

  @Column()
  def: number;

  @Column()
  spAtk: number;

  @Column()
  spDef: number;

  @Column()
  velocidad: number;
}