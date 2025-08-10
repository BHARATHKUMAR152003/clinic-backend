import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      secretOrKey: 'YOUR_SECRET_KEY', // Must be the same secret as in auth.module.ts
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
    });
  }

  async validate(payload: any) {
    // This is where you could add logic to find a user in the database
    // For now, we'll just return the payload's content
    return { username: payload.username };
  }
}