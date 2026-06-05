import axios from 'axios';
import { WeatherClient } from '../src/clients/weather.client';

jest.mock('axios');

const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('WeatherClient', () => {
  let weatherClient: WeatherClient;

  beforeEach(() => {
    jest.clearAllMocks();
    weatherClient = new WeatherClient();
  });

  it('should return weather data from api', async () => {
    const mockResponse = {
      current: {
        temperature_2m: 28,
        wind_speed_10m: 12,
      },
      hourly: {
        precipitation_probability: [15],
      },
    };

    mockedAxios.get.mockResolvedValue({
      data: mockResponse,
    });

    const result =
      await weatherClient.getWeather(
        19.076,
        72.8777
      );

    expect(result).toEqual(
      mockResponse
    );

    expect(
      mockedAxios.get
    ).toHaveBeenCalledWith(
      'https://api.open-meteo.com/v1/forecast',
      {
        params: {
          latitude: 19.076,
          longitude: 72.8777,
          current:
            'temperature_2m,wind_speed_10m',
          hourly:
            'precipitation_probability',
          forecast_days: 1,
        },
      }
    );
  });

  it('should propagate axios errors', async () => {
    mockedAxios.get.mockRejectedValue(
      new Error('API Error')
    );

    await expect(
      weatherClient.getWeather(
        19.076,
        72.8777
      )
    ).rejects.toThrow(
      'API Error'
    );
  });
});