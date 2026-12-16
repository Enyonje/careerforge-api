"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const bcrypt = __importStar(require("bcrypt"));
const users_repository_1 = require("../users/users.repository");
const prisma_service_1 = require("../../database/prisma.service");
const mailer_service_1 = require("./mailer/mailer.service");
let AuthService = class AuthService {
    constructor(userRepo, jwtService, prisma, mailerService) {
        this.userRepo = userRepo;
        this.jwtService = jwtService;
        this.prisma = prisma;
        this.mailerService = mailerService;
    }
    async validateUser(email, password) {
        const user = await this.userRepo.findByEmail(email);
        if (!user || !user.password)
            throw new common_1.UnauthorizedException('Invalid credentials');
        const isValid = await bcrypt.compare(password, user.password);
        if (!isValid)
            throw new common_1.UnauthorizedException('Invalid credentials');
        return user;
    }
    async login(dto) {
        const user = await this.validateUser(dto.email, dto.password);
        const payload = { sub: user.id, role: user.role };
        return {
            access_token: this.jwtService.sign(payload),
            user: {
                id: user.id,
                email: user.email,
                fullName: user.fullName,
                role: user.role,
            },
        };
    }
    async register(dto) {
        const existing = await this.userRepo.findByEmail(dto.email);
        if (existing)
            throw new common_1.UnauthorizedException('Email already in use');
        const hashedPassword = await bcrypt.hash(dto.password, 10);
        const newUser = await this.userRepo.createUser({
            email: dto.email,
            fullName: dto.fullName,
            password: hashedPassword,
        });
        const payload = { sub: newUser.id, email: newUser.email, role: newUser.role };
        return {
            access_token: this.jwtService.sign(payload),
            user: {
                id: newUser.id,
                email: newUser.email,
                fullName: newUser.fullName,
                role: newUser.role,
            },
        };
    }
    async forgotPassword(email) {
        const user = await this.userRepo.findByEmail(email);
        if (!user)
            throw new common_1.UnauthorizedException('User not found');
        const resetToken = this.jwtService.sign({ userId: user.id }, { expiresIn: '15m' });
        await this.prisma.passwordReset.create({
            data: { userId: user.id, token: resetToken },
        });
        const resetLink = `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`;
        await this.mailerService.sendMail(user.email, 'Password Reset Request', `Click here to reset your password: ${resetLink}`, `<p>Click <a href="${resetLink}">here</a> to reset your password.</p>`);
        return { message: 'Password reset link sent to your email.' };
    }
    async resetPassword(token, newPassword) {
        try {
            const payload = this.jwtService.verify(token);
            const userId = payload.userId;
            const hashedPassword = await bcrypt.hash(newPassword, 10);
            await this.prisma.user.update({
                where: { id: userId },
                data: { password: hashedPassword },
            });
            await this.prisma.passwordReset.deleteMany({ where: { userId } });
            return { message: 'Password reset successful.' };
        }
        catch {
            throw new common_1.UnauthorizedException('Invalid or expired reset token.');
        }
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [users_repository_1.UserRepository,
        jwt_1.JwtService,
        prisma_service_1.PrismaService,
        mailer_service_1.MailerService])
], AuthService);
//# sourceMappingURL=auth.service.js.map