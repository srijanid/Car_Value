import * as Joi from 'joi';

/**
 * Validates process.env at application bootstrap so that a missing or
 * malformed environment variable fails fast with a clear error instead of
 * causing confusing runtime failures later on.
 *
 * New variables are optional with sensible defaults so existing
 * .env.development / .env.test files keep working without changes.
 */
export const envValidationSchema = Joi.object({
  NODE_ENV: Joi.string()
    .valid('development', 'production', 'test')
    .default('development'),

  PORT: Joi.number().default(3000),

  // Required - already present in every existing env file.
  DB_NAME: Joi.string().required(),
  COOKIE_KEY: Joi.string().required(),

  // Rate limiting (Phase 1: security hardening). Optional with defaults so
  // nothing breaks if these are not yet set in an existing .env file.
  THROTTLE_TTL: Joi.number().default(60000), // ms
  THROTTLE_LIMIT: Joi.number().default(30), // requests per ttl window

  // Comma-separated list of allowed origins, or "*" for any (dev default).
  CORS_ORIGIN: Joi.string().default('*'),

  // JWT settings (kept optional for now; wired up in the auth phase).
  JWT_SECRET: Joi.string().optional(),
  JWT_ACCESS_EXPIRES_IN: Joi.string().default('15m'),
  JWT_REFRESH_EXPIRES_IN: Joi.string().default('7d'),
}).unknown(true); // allow other, unrelated env vars (CI, OS, etc.)
