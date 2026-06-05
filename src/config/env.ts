import dotenv from "dotenv";

dotenv.config();

function getEnv(
  key: string,
  defaultValue?: string
): string {
  const value = process.env[key];

  if (value) {
    return value;
  }

  if (defaultValue) {
    return defaultValue;
  }

  throw new Error(
    `Missing environment variable: ${key}`
  );
}

export const env = {
  PORT: Number(
    getEnv("PORT", "4000")
  ),

  REDIS_HOST: getEnv(
    "REDIS_HOST",
    "localhost"
  ),

  REDIS_PORT: Number(
    getEnv("REDIS_PORT", "6379")
  ),

  CITY_CACHE_TTL: Number(
    getEnv("CITY_CACHE_TTL", "3600")
  ),

  WEATHER_CACHE_TTL: Number(
    getEnv("WEATHER_CACHE_TTL", "600")
  ),

  GEOCODING_API_URL: getEnv(
    "GEOCODING_API_URL",
    ""
  ),

};