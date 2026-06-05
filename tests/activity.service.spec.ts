import { ActivityService } from '../src/services/activity.service';
import { Activity } from '../src/types/activity.types';

describe('ActivityService', () => {
  let activityService: ActivityService;

  beforeEach(() => {
    activityService = new ActivityService();
  });

  describe('rank', () => {
    it('should rank skiing highest for very cold weather', () => {
      const weather = {
        temperature: 0,
        windSpeed: 5,
        rainProbability: 10,
      };

      const result = activityService.rank(weather);

      expect(result[0]).toEqual({
        activity: Activity.SKIING,
        score: 100,
      });
    });

    it('should rank surfing highest for warm and windy weather', () => {
      const weather = {
        temperature: 25,
        windSpeed: 15,
        rainProbability: 10,
      };

      const result = activityService.rank(weather);

      expect(result).toContainEqual({
        activity: Activity.SURFING,
        score: 100,
      });
    });

    it('should rank outdoor sightseeing highly for pleasant weather', () => {
      const weather = {
        temperature: 24,
        windSpeed: 5,
        rainProbability: 5,
      };

      const result = activityService.rank(weather);

      const outdoor = result.find(
        item => item.activity === Activity.OUTDOOR_SIGHTSEEING
      );

      expect(outdoor?.score).toBe(100);
    });

    it('should rank indoor sightseeing highest when rain probability is high', () => {
      const weather = {
        temperature: 20,
        windSpeed: 5,
        rainProbability: 80,
      };

      const result = activityService.rank(weather);

      const indoor = result.find(
        item => item.activity === Activity.INDOOR_SIGHTSEEING
      );

      expect(indoor?.score).toBe(100);
    });

    it('should return activities sorted by score descending', () => {
      const weather = {
        temperature: 25,
        windSpeed: 15,
        rainProbability: 10,
      };

      const result = activityService.rank(weather);

      for (let i = 0; i < result.length - 1; i++) {
        expect(result[i].score).toBeGreaterThanOrEqual(
          result[i + 1].score
        );
      }
    });

    it('should calculate scores correctly for mixed weather conditions', () => {
      const weather = {
        temperature: 22,
        windSpeed: 12,
        rainProbability: 15,
      };

      const result = activityService.rank(weather);

      expect(result).toContainEqual({
        activity: Activity.SURFING,
        score: 100,
      });

      expect(result).toContainEqual({
        activity: Activity.OUTDOOR_SIGHTSEEING,
        score: 100,
      });

      expect(result).toContainEqual({
        activity: Activity.SKIING,
        score: 10,
      });

      expect(result).toContainEqual({
        activity: Activity.INDOOR_SIGHTSEEING,
        score: 40,
      });
    });
  });
});