import {
  Column,
  CreateDateColumn,
  Entity,
  JoinTable,
  ManyToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { UserRoles } from '../../common/enums/users.enum';
import { Role } from './role.entity';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({length: 20})
  name: string;

  @Column({unique: true})
  email: string;

  @Column()
  password: string;
  
  @ManyToMany(() => Role, {eager: true})
  @JoinTable({name: "user_roles"})
  roles: Role[];

  @Column({default: true})
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}