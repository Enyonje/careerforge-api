import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { UserRepository } from '../users/users.repository';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
    constructor(private readonly userRepo: UserRepository) {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            secretOrKey: process.env.JWT_SECRET || 'supersecret',
        });
    }

    async validate(payload: any) {
        // payload contains { sub: user.id, email: user.email, role: user.role }
        const user = await this.userRepo.findById(payload.sub);

        if (!user) {
            return null;
        }

        return {
            id: user.id,
            email: user.email,
            fullName: user.fullName,
            role: user.role, // ✅ include role so profile works
        };
    }
}
