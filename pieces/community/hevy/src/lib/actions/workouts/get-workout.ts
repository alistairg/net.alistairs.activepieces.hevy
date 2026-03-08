import { createAction, Property } from '@activepieces/pieces-framework';
import { HttpMethod } from '@activepieces/pieces-common';
import { hevyAuth } from '../../auth';
import { hevyApiCall } from '../../common/client';
import { Workout } from '../../common/types';

export const getWorkout = createAction({
  name: 'get_workout',
  displayName: 'Get Workout',
  description: 'Get a single workout by its ID',
  auth: hevyAuth,
  props: {
    workoutId: Property.ShortText({
      displayName: 'Workout ID',
      description: 'The ID of the workout to retrieve',
      required: true,
    }),
  },
  async run(context) {
    return await hevyApiCall<Workout>(
      { apiKey: context.auth.secret_text },
      HttpMethod.GET,
      `/workouts/${context.propsValue.workoutId}`,
    );
  },
});
