export const typeDefs = `#graphql

type Query {
  citySuggestions(input: String!): [City!]!

  weather(cityName: String!): Weather!

  rankedActivities(cityName: String!): [ActivityRanking!]!
}

type City {
  name: String!
  country: String!
  latitude: Float!
  longitude: Float!
}

type Weather {
  temperature: Float!
  windSpeed: Float!
  rainProbability: Float!
}

type ActivityRanking {
  activity: Activity!
  score: Int!
}

enum Activity {
  SKIING
  SURFING
  INDOOR_SIGHTSEEING
  OUTDOOR_SIGHTSEEING
}
`;