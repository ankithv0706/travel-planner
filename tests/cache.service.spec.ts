import { CacheService } from '../src/cache/cache.service';
import { redis } from '../src/cache/redis';

jest.mock('../src/cache/redis', () => ({
  redis: {
    get: jest.fn(),
    set: jest.fn(),
  },
}));

describe('CacheService', () => {
  let cacheService: CacheService;

  beforeEach(() => {
    jest.clearAllMocks();
    cacheService = new CacheService();
  });

  it('should return cached value when key exists', async () => {
    const cachedValue = {
      city: 'Mumbai',
    };

    (redis.get as jest.Mock).mockResolvedValue(
      JSON.stringify(cachedValue)
    );

    const callback = jest.fn();

    const result =
      await cacheService.getOrSet(
        'city:mumbai',
        300,
        callback
      );

    expect(result).toEqual(
      cachedValue
    );

    expect(redis.get)
      .toHaveBeenCalledWith(
        'city:mumbai'
      );

    expect(callback)
      .not.toHaveBeenCalled();

    expect(redis.set)
      .not.toHaveBeenCalled();
  });

  it('should call callback and cache result when key does not exist', async () => {
    (redis.get as jest.Mock)
      .mockResolvedValue(null);

    const value = {
      city: 'Mumbai',
    };

    const callback = jest
      .fn()
      .mockResolvedValue(value);

    const result =
      await cacheService.getOrSet(
        'city:mumbai',
        300,
        callback
      );

    expect(result).toEqual(
      value
    );

    expect(callback)
      .toHaveBeenCalledTimes(1);

    expect(redis.set)
      .toHaveBeenCalledWith(
        'city:mumbai',
        JSON.stringify(value),
        'EX',
        300
      );
  });

  it('should propagate callback errors', async () => {
    (redis.get as jest.Mock)
      .mockResolvedValue(null);

    const callback = jest
      .fn()
      .mockRejectedValue(
        new Error('API failed')
      );

    await expect(
      cacheService.getOrSet(
        'city:mumbai',
        300,
        callback
      )
    ).rejects.toThrow(
      'API failed'
    );

    expect(redis.set)
      .not.toHaveBeenCalled();
  });
});