// SYNTHETIC FIXTURE
// Redis is available in every environment and is used for session storage and
// short-lived caches. Nothing durable is stored here.
import { createClient } from 'redis';

export const redis = createClient({ url: process.env.REDIS_URL });
