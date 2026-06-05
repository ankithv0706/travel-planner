import {
  Activity,
  ActivityRanking,
} from "../types/activity.types";

export class ActivityService {
  rank(weather: any): ActivityRanking[] {
    const rankings: ActivityRanking[] = [];

    rankings.push({
      activity: Activity.SKIING,
      score:
        weather.temperature < 5
          ? 100
          : 10,
    });

    rankings.push({
      activity: Activity.SURFING,
      score:
        (weather.temperature > 20
          ? 50
          : 0) +
        (weather.windSpeed > 10
          ? 50
          : 0),
    });

    rankings.push({
      activity:
        Activity.OUTDOOR_SIGHTSEEING,
      score:
        (weather.temperature >= 18 &&
        weather.temperature <= 30
          ? 50
          : 0) +
        (weather.rainProbability < 20
          ? 50
          : 0),
    });

    rankings.push({
      activity:
        Activity.INDOOR_SIGHTSEEING,
      score:
        weather.rainProbability > 60
          ? 100
          : 40,
    });

    return rankings.sort(
      (a, b) => b.score - a.score
    );
  }
}