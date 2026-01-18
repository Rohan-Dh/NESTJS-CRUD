import { TypeOrmModule } from '@nestjs/typeorm';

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