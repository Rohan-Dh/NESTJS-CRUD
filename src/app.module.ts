import { Module } from '@nestjs/common';
import { UserModule } from './user/user.module';
import { databaseConfig } from './database/database.config';

@Module({
  imports: [databaseConfig, UserModule],
})
export class AppModule {}
