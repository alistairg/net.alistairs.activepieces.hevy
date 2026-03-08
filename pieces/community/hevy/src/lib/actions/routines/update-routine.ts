import { createAction, Property } from '@activepieces/pieces-framework';
import { HttpMethod } from '@activepieces/pieces-common';
import { hevyAuth } from '../../auth';
import { hevyApiCall } from '../../common/client';
import { routineDropdown } from '../../common/props';
import { Routine, UpdateRoutineRequest } from '../../common/types';

const EXERCISES_EXAMPLE = JSON.stringify(
  [
    {
      exercise_template_id: 'D04AC939',
      sets: [
        { type: 'normal', weight_kg: 65, reps: 8 },
        { type: 'normal', weight_kg: 65, reps: 8 },
      ],
      rest_seconds: 90,
    },
  ],
  null,
  2,
);

export const updateRoutine = createAction({
  name: 'update_routine',
  displayName: 'Update Routine',
  description: 'Update an existing routine by its ID',
  auth: hevyAuth,
  props: {
    routineId: routineDropdown,
    title: Property.ShortText({
      displayName: 'Title',
      description: 'Title of the routine',
      required: true,
    }),
    notes: Property.LongText({
      displayName: 'Notes',
      description: 'Notes for the routine',
      required: false,
    }),
    exercises: Property.Json({
      displayName: 'Exercises',
      description: `JSON array of exercises. Each exercise needs: exercise_template_id, sets[]. Each set needs: type (warmup/normal/failure/dropset). Optional set fields: weight_kg, reps, distance_meters, duration_seconds, custom_metric, rep_range ({start, end}). Optional exercise fields: notes, rest_seconds, superset_id.

Example:
${EXERCISES_EXAMPLE}`,
      required: true,
    }),
  },
  async run(context) {
    const { routineId, title, notes, exercises } = context.propsValue;

    const body: UpdateRoutineRequest = {
      title,
      exercises: exercises as unknown as UpdateRoutineRequest['exercises'],
      notes: notes ?? null,
    };

    return await hevyApiCall<Routine>(
      { apiKey: context.auth.secret_text },
      HttpMethod.PUT,
      `/routines/${routineId}`,
      { routine: body },
    );
  },
});
