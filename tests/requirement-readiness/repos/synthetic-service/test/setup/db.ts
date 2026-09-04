// SYNTHETIC FIXTURE
/**
 * Integration tests run against a disposable Postgres container plus the Redis container
 * declared in docker-compose.test.yml. Each test file gets a truncated database.
 * There is no production-sized dataset available in any test environment.
 */
export async function resetDatabase() { /* ... */ }
