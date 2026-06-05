export const CacheKeys = {
  city: (input: string) =>
    `city:${input.toLowerCase()}`,

  weather: (
    latitude: number,
    longitude: number
  ) => `weather:${latitude}:${longitude}`,
};