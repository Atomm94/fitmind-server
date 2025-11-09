import { registerAs } from '@nestjs/config';

export default registerAs('app', () => ({
    port: parseInt(process.env.PORT!, 10) ?? 3000,
    jwtSecret: process.env.JWT_SECRET ?? '46c54a1a590c8bfc9ab8d260f936b0cf',
    jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? '3600s',
    aiApiUrl: process.env.AI_API_URL ?? 'http://localhost:8000',
}));
