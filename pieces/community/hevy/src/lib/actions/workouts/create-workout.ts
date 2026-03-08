import { createAction, Property } from '@activepieces/pieces-framework';
import { HttpMethod } from '@activepieces/pieces-common';
import { hevyAuth } from '../../auth';
import { hevyApiCall } from '../../common/client';
import { Workout, CreateWorkoutRequest } from '../../common/types';

const EXERCISES_EXAMPLE = JSON.stringify(
  [
    {
      title: 'Bench Press (Barbell)',
      exercise_template_id: 'D04AC939',
      sets: [
        { type: 'warmup', weight_kg: 40, reps: 10 },
        { type: 'normal', weight_kg: 60, reps: 8 },
        { type: 'normal', weight_kg: 60, reps: 8 },
      ],
      notes: 'Focus on form',
      superset_id: null,
    },
  ],
  null,
  2,
);

export const createWorkout = createAction({
  name: 'create_workout',
  displayName: 'Create Workout',
  description: 'Create a new workout with exercises and sets',
  auth: hevyAuth,
  props: {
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
    const { title, startTime, endTime, description, isPrivate, exercises } =
      context.propsValue;

    const body: CreateWorkoutRequest = {
      title,
      start_time: startTime,
      end_time: endTime,
      exercises: exercises as unknown as CreateWorkoutRequest['exercises'],
      description: description ?? null,
      is_private: isPrivate ?? false,
    };

    return await hevyApiCall<Workout>(
      { apiKey: context.auth.secret_text },
      HttpMethod.POST,
      '/workouts',
      { workout: body },
    );
  },
});
