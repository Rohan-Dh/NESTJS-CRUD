import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { UserRoles } from '../../common/enums/users.enum';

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

  @Column({
    type: 'enum',
    enum: UserRoles,
    default: UserRoles.USER,
  })
  role: UserRoles;

  @Column({default: true})
  isActive: boolean;
}