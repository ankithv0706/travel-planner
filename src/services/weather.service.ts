import { CacheService } from "../cache/cache.service";
import { CacheKeys } from "../cache/cache.keys";
import { WeatherClient } from "../clients/weather.client";
import { env } from "../config/env";

export class WeatherService {
  private weatherClient =
    new WeatherClient();

  private cache =
    new CacheService();

  async getWeather(
    latitude: number,
    longitude: number
  ) {
    return this.cache.getOrSet(
      CacheKeys.weather(
        latitude,
        longitude
      ),
      env.WEATHER_CACHE_TTL,
      async () => {
        const response =
          await this.weatherClient.getWeather(
            latitude,
            longitude
          );

        return {
          temperature:
            response.current.temperature_2m,

          windSpeed:
            response.current.wind_speed_10m,

          rainProbability:
            response.hourly
              .precipitation_probability?.[0] ??
            0,
        };
      }
    );
  }
}