import axios from "axios";

export class CityClient {
  async search(name: string) {
    const response = await axios.get(
      "https://geocoding-api.open-meteo.com/v1/search",
      {
        params: {
          name,
          count: 10,
        },
      }
    );

    return response.data.results ?? [];
  }
}