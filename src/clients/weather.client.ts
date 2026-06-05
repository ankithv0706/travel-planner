import axios from "axios";

export class WeatherClient {
  async getWeather(
    latitude: number,
    longitude: number
  ) {
    const response = await axios.get(
      "https://api.open-meteo.com/v1/forecast",
      {
        params: {
          latitude,
          longitude,
          current:
            "temperature_2m,wind_speed_10m",
          hourly:
            "precipitation_probability",
          forecast_days: 1,
        },
      }
    );

    return response.data;
  }
}