import { createAction } from '@activepieces/pieces-framework';
import { HttpMethod } from '@activepieces/pieces-common';
import { hevyAuth } from '../../auth';
import { hevyApiCall } from '../../common/client';
import { WorkoutCountResponse } from '../../common/types';

export const getWorkoutCount = createAction({
  name: 'get_workout_count',
  displayName: 'Get Workout Count',
  description: 'Get the total number of workouts on your Hevy account',
  auth: hevyAuth,
  props: {},
  async run(context) {
    return await hevyApiCall<WorkoutCountResponse>(
      { apiKey: context.auth.secret_text },
      HttpMethod.GET,
      '/workouts/count',
    );
  },
});
