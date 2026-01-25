import {
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Query,
  // UnauthorizedException,
} from '@nestjs/common';
import { AuthServiceContract } from './contracts/auth.service.contract';
import { STATUS_CODES } from 'node:http';
import { JWTPayload } from 'jose';
import { OAuth2Tokens } from 'arctic';
// import { AuthUser } from './interface/auth.user.interface';

@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthServiceContract) {}

  @Get('google')
  @HttpCode(201)
  // @UseInterceptors(AnyFilesInterceptor())
  async getGoogleLogin() {
    const url = await this.auth.generateGoogleLoginPageUrl();
    if(!url) return "Unable to craete url";
    return url
  }

  @Get('google/callback')
  async googleCallback(
    @Query('code') code: string,
    @Query("state") state: string,
  ) {
    if (!code || !state) return "Unable to create code";
    // console.log(state, code);

    const tokens: OAuth2Tokens = await this.auth.handleGoogleCallback(
      state,
      code,
    );

    return this.auth.loginWithGoogle(tokens);
  }
}
