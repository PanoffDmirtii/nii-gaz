import { BaseEntity, Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class TableData extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  point: string;

  @Column({ nullable: true, type: 'numeric' })
  distance: number;

  @Column({
    type: 'date',
  })
  date: Date;

  @Column({
    type: 'numeric',
    precision: 5,
    scale: 2,
  })
  level: number;

  @Column({
    type: 'numeric',
  })
  average: number;

  @Column({
    type: 'numeric',
  })
  max: number;
}
