import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../database/entities/user.entity';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { UserServiceContract } from './contracts/user.service.contract';

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  providers: [
    {
      provide: UserServiceContract,
      useClass: UserService,
    }
  ],
  controllers: [UserController]
})
export class UserModule {}
