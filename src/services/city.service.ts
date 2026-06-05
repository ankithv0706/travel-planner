// import { CacheService } from "../cache/cache.service";
// import { CacheKeys } from "../cache/cache.keys";
// import { CityClient } from "../clients/city.client";
// import { env } from "../config/env";

// export class CityService {
//   private cityClient =
//     new CityClient();

//   private cache =
//     new CacheService();

//   async searchCities(
//     input: string
//   ) {
//     return this.cache.getOrSet(
//       CacheKeys.city(input),
//       env.CITY_CACHE_TTL,
//       () =>
//         this.cityClient.search(
//           input
//         )
//     );
//   }
// }


import { CityClient } from "../clients/city.client";
import { CacheService } from "../cache/cache.service";
import { CacheKeys } from "../cache/cache.keys";
import { env } from "../config/env";

export class CityService {
  private cityClient = new CityClient();
  private cache = new CacheService();

  async searchCities(input: string) {
    return this.cache.getOrSet(
      CacheKeys.city(input),
      env.CITY_CACHE_TTL,
      () => this.cityClient.search(input)
    );
  }

  async getCityByName(name: string) {
    const cities = await this.searchCities(
      name
    );

    if (!cities.length) {
      throw new Error(
        `City '${name}' not found`
      );
    }

    return cities[0];
  }
}