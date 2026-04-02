import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'games' })
export class Game {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 255, unique: true })
  name!: string;

  @Column({ type: 'varchar', length: 255 })
  publisher!: string;

  @Column({ type: 'datetime' })
  releaseDate!: Date;

  @Column({ type: 'varchar', length: 100 })
  genre!: string;
}
