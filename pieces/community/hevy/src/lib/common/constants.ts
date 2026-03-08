export const HEVY_API_BASE_URL = 'https://api.hevyapp.com/v1';

export const HEVY_PAGINATION = {
  workouts: { maxPageSize: 10, defaultPageSize: 10 },
  exerciseTemplates: { maxPageSize: 100, defaultPageSize: 20 },
  routines: { maxPageSize: 10, defaultPageSize: 10 },
  routineFolders: { maxPageSize: 10, defaultPageSize: 10 },
  workoutEvents: { maxPageSize: 10, defaultPageSize: 10 },
} as const;
