import { createAction, Property } from '@activepieces/pieces-framework';
import { HttpMethod } from '@activepieces/pieces-common';
import { hevyAuth } from '../../auth';
import { hevyApiCall } from '../../common/client';
import { routineFolderDropdown } from '../../common/props';
import { Routine, CreateRoutineRequest } from '../../common/types';

const EXERCISES_EXAMPLE = JSON.stringify(
  [
    {
      exercise_template_id: 'D04AC939',
      sets: [
        { type: 'normal', weight_kg: 60, reps: 8 },
        { type: 'normal', weight_kg: 60, reps: 8 },
        { type: 'normal', weight_kg: 60, reps: 8 },
      ],
      notes: 'Slow eccentric',
      rest_seconds: 120,
      superset_id: null,
    },
  ],
  null,
  2,
);

export const createRoutine = createAction({
  name: 'create_routine',
  displayName: 'Create Routine',
  description: 'Create a new routine with exercises and sets',
  auth: hevyAuth,
  props: {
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
    folderId: routineFolderDropdown,
    exercises: Property.Json({
      displayName: 'Exercises',
      description: `JSON array of exercises. Each exercise needs: exercise_template_id, sets[]. Each set needs: type (warmup/normal/failure/dropset). Optional set fields: weight_kg, reps, distance_meters, duration_seconds, custom_metric, rep_range ({start, end}). Optional exercise fields: notes, rest_seconds, superset_id.

Example:
${EXERCISES_EXAMPLE}`,
      required: true,
    }),
  },
  async run(context) {
    const { title, notes, folderId, exercises } = context.propsValue;

    const body: CreateRoutineRequest = {
      title,
      exercises: exercises as unknown as CreateRoutineRequest['exercises'],
      notes: notes ?? null,
      folder_id: folderId ? Number(folderId) : null,
    };

    return await hevyApiCall<Routine>(
      { apiKey: context.auth.secret_text },
      HttpMethod.POST,
      '/routines',
      { routine: body },
    );
  },
});
