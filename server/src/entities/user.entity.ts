import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { Role, ROLES } from '../constants/role.constants';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ enum: ROLES })
  role: Role;

  @Column({ unique: true })
  username: string;

  @Column({ select: false })
  password: string;
}
