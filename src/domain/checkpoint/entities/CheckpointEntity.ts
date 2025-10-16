import {Entity, PrimaryGeneratedColumn, Column} from 'typeorm';
import {CheckPointIdentifierType} from '../../../commom/types/checkPoint';

@Entity('checkpoint')
export class CheckpointEntity {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column('text')
  collaborator_cpf: string;

  @Column('text')
  time_check_point: string;

  @Column({type: 'integer', nullable: true})
  register_type?: number;

  @Column({type: 'text', enum: CheckPointIdentifierType})
  identifier_type: CheckPointIdentifierType;

  @Column()
  marking_type: number;

  @Column('text')
  device?: string;

  @Column('text')
  recognition_type: string;

  @Column({type: 'text', nullable: true})
  data_image?: string;

  @Column({type: 'text', nullable: true})
  time_zone_check_point?: string;

  @Column('text')
  employer_identification?: string;

  @Column('text')
  employer_identification_type?: string;

  @Column()
  client_base_id?: number;

  @Column('text')
  loc_latitude: string;

  @Column('text')
  loc_longitude: string;

  @Column({type: 'float'})
  loc_speed: number;

  @Column('text')
  loc_timestamp: string;

  @Column({type: 'boolean', default: false})
  isSync: boolean;
}
