import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';

export const databaseConfig = TypeOrmModule.forRoot({
  type: 'mysql',
  host: 'localhost',
  port: 3306,
  username: 'root',
  password: '',
  database: 'test',
  autoLoadEntities: true,
  synchronize: true,
});