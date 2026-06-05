import { CityService } from "../services/city.service";
import { WeatherService } from "../services/weather.service";
import { ActivityService } from "../services/activity.service";

const cityService = new CityService();
const weatherService = new WeatherService();
const activityService = new ActivityService();

export const resolvers = {
  Query: {
    citySuggestions: async (
      _: unknown,
      args: { input: string }
    ) => {
      return cityService.searchCities(args.input);
    },

    weather: async (
      _: unknown,
      args: { cityName: string }
    ) => {
      const city =
        await cityService.getCityByName(
          args.cityName
        );

      return weatherService.getWeather(
        city.latitude,
        city.longitude
      );
    },

    rankedActivities: async (
      _: unknown,
      args: { cityName: string }
    ) => {
      const city =
        await cityService.getCityByName(
          args.cityName
        );

      const weather =
        await weatherService.getWeather(
          city.latitude,
          city.longitude
        );

      return activityService.rank(weather);
    },
  },
};