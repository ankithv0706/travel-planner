import axios from 'axios';
import { CityClient } from '../src/clients/city.client';

jest.mock('axios');

const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('CityClient', () => {
  let cityClient: CityClient;

  beforeEach(() => {
    jest.clearAllMocks();
    cityClient = new CityClient();
  });

  it('should return city results', async () => {
    const mockCities = [
      {
        name: 'Mumbai',
        latitude: 19.076,
        longitude: 72.8777,
      },
    ];

    mockedAxios.get.mockResolvedValue({
      data: {
        results: mockCities,
      },
    });

    const result =
      await cityClient.search('Mumbai');

    expect(result).toEqual(
      mockCities
    );

    expect(
      mockedAxios.get
    ).toHaveBeenCalledWith(
      'https://geocoding-api.open-meteo.com/v1/search',
      {
        params: {
          name: 'Mumbai',
          count: 10,
        },
      }
    );
  });

  it('should return empty array when results are missing', async () => {
    mockedAxios.get.mockResolvedValue({
      data: {},
    });

    const result =
      await cityClient.search('Mumbai');

    expect(result).toEqual([]);
  });

  it('should propagate axios errors', async () => {
    mockedAxios.get.mockRejectedValue(
      new Error('Network error')
    );

    await expect(
      cityClient.search('Mumbai')
    ).rejects.toThrow(
      'Network error'
    );
  });
});