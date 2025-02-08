import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Role, ROLES } from '../constants/role.constants';
import { Department } from './department.entity';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  fullname: string;

  @Column({ enum: ROLES })
  role: Role;

  @Column({ unique: true })
  email: string;

  @Column()
  phone: string;

  @Column({ select: false })
  password: string;

  @Column({ default: false })
  isDeleted: boolean;

  @ManyToOne(() => Department)
  @JoinColumn()
  department: Department;
}
