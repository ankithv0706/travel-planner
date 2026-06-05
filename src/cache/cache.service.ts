import { redis } from "./redis";

export class CacheService {
  async getOrSet<T>(
    key: string,
    ttl: number,
    callback: () => Promise<T>
  ): Promise<T> {
    const cached =
      await redis.get(key);

    if (cached) {
      return JSON.parse(cached);
    }

    const value =
      await callback();

    await redis.set(
      key,
      JSON.stringify(value),
      "EX",
      ttl
    );

    return value;
  }
}