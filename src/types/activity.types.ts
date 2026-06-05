export enum Activity {
  SKIING = "SKIING",
  SURFING = "SURFING",
  INDOOR_SIGHTSEEING = "INDOOR_SIGHTSEEING",
  OUTDOOR_SIGHTSEEING = "OUTDOOR_SIGHTSEEING",
}

export interface ActivityRanking {
  activity: Activity;
  score: number;
}