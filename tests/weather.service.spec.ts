import { WeatherService } from '../src/services/weather.service';
import { WeatherClient } from '../src/clients/weather.client';
import { CacheService } from '../src/cache/cache.service';

jest.mock('../src/clients/weather.client');
jest.mock('../src/cache/cache.service');

describe('WeatherService', () => {
  let weatherService: WeatherService;

  beforeEach(() => {
    jest.clearAllMocks();
    weatherService = new WeatherService();
  });

  it('should return transformed weather data', async () => {
    const apiResponse = {
      current: {
        temperature_2m: 25,
        wind_speed_10m: 15,
      },
      hourly: {
        precipitation_probability: [30],
      },
    };

    (
      WeatherClient.prototype
        .getWeather as jest.Mock
    ).mockResolvedValue(apiResponse);

    (
      CacheService.prototype
        .getOrSet as jest.Mock
    ).mockImplementation(
      async (
        key,
        ttl,
        callback
      ) => callback()
    );

    const result =
      await weatherService.getWeather(
        19.076,
        72.8777
      );

    expect(result).toEqual({
      temperature: 25,
      windSpeed: 15,
      rainProbability: 30,
    });

    expect(
      WeatherClient.prototype
        .getWeather
    ).toHaveBeenCalledWith(
      19.076,
      72.8777
    );
  });

  it('should default rainProbability to 0 when missing', async () => {
    const apiResponse = {
      current: {
        temperature_2m: 20,
        wind_speed_10m: 10,
      },
      hourly: {},
    };

    (
      WeatherClient.prototype
        .getWeather as jest.Mock
    ).mockResolvedValue(apiResponse);

    (
      CacheService.prototype
        .getOrSet as jest.Mock
    ).mockImplementation(
      async (
        key,
        ttl,
        callback
      ) => callback()
    );

    const result =
      await weatherService.getWeather(
        10,
        20
      );

    expect(result).toEqual({
      temperature: 20,
      windSpeed: 10,
      rainProbability: 0,
    });
  });

  it('should use cache service', async () => {
    const cachedResult = {
      temperature: 30,
      windSpeed: 12,
      rainProbability: 5,
    };

    (
      CacheService.prototype
        .getOrSet as jest.Mock
    ).mockResolvedValue(
      cachedResult
    );

    const result =
      await weatherService.getWeather(
        1,
        2
      );

    expect(result).toEqual(
      cachedResult
    );

    expect(
      CacheService.prototype
        .getOrSet
    ).toHaveBeenCalledTimes(1);
  });
});