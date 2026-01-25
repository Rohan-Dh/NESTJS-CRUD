import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class JwtProvider {
  constructor(
    private readonly jwtService: JwtService,
    private readonly config: ConfigService,
  ) {}
  public async getTokens(
    payload: any,
    expiresInForAccess?: number | null,
    expiresInForRefresh?: number | null,
  ): Promise<{ accessToken: string, refreshToken: string }> {
    const [at, rt] = await Promise.all([
      this.jwtService.signAsync(
        { ...payload },
        {
          secret: this.config.getOrThrow<string>('jwt.accessTokenSecret'),
          expiresIn: expiresInForAccess
            ? expiresInForAccess
            : this.config.getOrThrow<number>('jwt.accessTokenExpiry'),
        },
      ),
      this.jwtService.signAsync(
        { ...payload },
        {
          secret: this.config.getOrThrow<string>('jwt.refreshTokenSecret'),
          expiresIn: expiresInForRefresh
            ? expiresInForRefresh
            : this.config.getOrThrow<number>('jwt.refreshTokenExpiry'),
        },
      ),
    ]);
    return {
      accessToken: at,
      refreshToken: rt,
    };
  }
}
