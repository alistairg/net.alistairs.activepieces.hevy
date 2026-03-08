import { createAction, Property } from '@activepieces/pieces-framework';
import { HttpMethod } from '@activepieces/pieces-common';
import { hevyAuth } from '../../auth';
import { hevyApiCall } from '../../common/client';
import { Workout, UpdateWorkoutRequest } from '../../common/types';

const EXERCISES_EXAMPLE = JSON.stringify(
  [
    {
      title: 'Bench Press (Barbell)',
      exercise_template_id: 'D04AC939',
      sets: [
        { type: 'normal', weight_kg: 60, reps: 8 },
        { type: 'normal', weight_kg: 65, reps: 6 },
      ],
    },
  ],
  null,
  2,
);

export const updateWorkout = createAction({
  name: 'update_workout',
  displayName: 'Update Workout',
  description: 'Update an existing workout by its ID',
  auth: hevyAuth,
  props: {
    workoutId: Property.ShortText({
      displayName: 'Workout ID',
      description: 'The ID of the workout to update',
      required: true,
    }),
    title: Property.ShortText({
      displayName: 'Title',
      description: 'Title of the workout',
      required: true,
    }),
    startTime: Property.DateTime({
      displayName: 'Start Time',
      description: 'When the workout started (ISO 8601)',
      required: true,
    }),
    endTime: Property.DateTime({
      displayName: 'End Time',
      description: 'When the workout ended (ISO 8601)',
      required: true,
    }),
    description: Property.LongText({
      displayName: 'Description',
      description: 'Workout description',
      required: false,
    }),
    isPrivate: Property.Checkbox({
      displayName: 'Private',
      description: 'Whether the workout is private',
      required: false,
      defaultValue: false,
    }),
    exercises: Property.Json({
      displayName: 'Exercises',
      description: `JSON array of exercises with sets. Each exercise needs: title, exercise_template_id, sets[]. Each set needs: type (warmup/normal/failure/dropset). Optional set fields: weight_kg, reps, distance_meters, duration_seconds, custom_metric, rpe (6-10).

Example:
${EXERCISES_EXAMPLE}`,
      required: true,
    }),
  },
  async run(context) {
    const {
      workoutId,
      title,
      startTime,
      endTime,
      description,
      isPrivate,
      exercises,
    } = context.propsValue;

    const body: UpdateWorkoutRequest = {
      title,
      start_time: startTime,
      end_time: endTime,
      exercises: exercises as unknown as UpdateWorkoutRequest['exercises'],
      description: description ?? null,
      is_private: isPrivate ?? false,
    };

    return await hevyApiCall<Workout>(
      { apiKey: context.auth.secret_text },
      HttpMethod.PUT,
      `/workouts/${workoutId}`,
      { workout: body },
    );
  },
});
