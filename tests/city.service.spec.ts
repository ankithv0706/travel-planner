import { CityService } from '../src/services/city.service';
import { CityClient } from '../src/clients/city.client';
import { CacheService } from '../src/cache/cache.service';

jest.mock('../src/clients/city.client');
jest.mock('../src/cache/cache.service');

describe('CityService', () => {
  let cityService: CityService;

  beforeEach(() => {
    jest.clearAllMocks();
    cityService = new CityService();
  });

  describe('searchCities', () => {
    it('should return cities from cache service', async () => {
      const cities = [
        {
          name: 'Mumbai',
          latitude: 19.076,
          longitude: 72.8777,
        },
      ];

      (
        CacheService.prototype.getOrSet as jest.Mock
      ).mockResolvedValue(cities);

      const result =
        await cityService.searchCities(
          'Mumbai'
        );

      expect(result).toEqual(cities);

      expect(
        CacheService.prototype.getOrSet
      ).toHaveBeenCalledTimes(1);
    });
  });

  describe('getCityByName', () => {
    it('should return first city when city exists', async () => {
      const cities = [
        {
          name: 'Mumbai',
          latitude: 19.076,
          longitude: 72.8777,
        },
      ];

      jest
        .spyOn(
          cityService,
          'searchCities'
        )
        .mockResolvedValue(cities);

      const result =
        await cityService.getCityByName(
          'Mumbai'
        );

      expect(result).toEqual(cities[0]);

      expect(
        cityService.searchCities
      ).toHaveBeenCalledWith(
        'Mumbai'
      );
    });

    it('should throw error when city is not found', async () => {
      jest
        .spyOn(
          cityService,
          'searchCities'
        )
        .mockResolvedValue([]);

      await expect(
        cityService.getCityByName(
          'UnknownCity'
        )
      ).rejects.toThrow(
        "City 'UnknownCity' not found"
      );
    });
  });
});