import { createAction, Property } from '@activepieces/pieces-framework';
import { HttpMethod } from '@activepieces/pieces-common';
import { hevyAuth } from '../../auth';
import { hevyApiCall } from '../../common/client';
import {
  ExerciseTemplate,
  CreateExerciseTemplateRequest,
  EXERCISE_TYPES,
  EQUIPMENT_CATEGORIES,
  MUSCLE_GROUPS,
} from '../../common/types';

export const createExerciseTemplate = createAction({
  name: 'create_exercise_template',
  displayName: 'Create Exercise Template',
  description: 'Create a new custom exercise template',
  auth: hevyAuth,
  props: {
    title: Property.ShortText({
      displayName: 'Title',
      description: 'Name of the exercise',
      required: true,
    }),
    exerciseType: Property.StaticDropdown({
      displayName: 'Exercise Type',
      description: 'The type of exercise',
      required: true,
      options: {
        options: EXERCISE_TYPES.map((t) => ({ label: t.replace(/_/g, ' '), value: t })),
      },
    }),
    equipmentCategory: Property.StaticDropdown({
      displayName: 'Equipment',
      description: 'Equipment used for this exercise',
      required: true,
      options: {
        options: EQUIPMENT_CATEGORIES.map((e) => ({ label: e.replace(/_/g, ' '), value: e })),
      },
    }),
    muscleGroup: Property.StaticDropdown({
      displayName: 'Primary Muscle Group',
      description: 'The primary muscle group targeted',
      required: true,
      options: {
        options: MUSCLE_GROUPS.map((m) => ({ label: m.replace(/_/g, ' '), value: m })),
      },
    }),
    otherMuscles: Property.StaticMultiSelectDropdown({
      displayName: 'Secondary Muscle Groups',
      description: 'Other muscle groups targeted',
      required: false,
      options: {
        options: MUSCLE_GROUPS.map((m) => ({ label: m.replace(/_/g, ' '), value: m })),
      },
    }),
  },
  async run(context) {
    const { title, exerciseType, equipmentCategory, muscleGroup, otherMuscles } =
      context.propsValue;

    const body: CreateExerciseTemplateRequest = {
      title,
      exercise_type: exerciseType,
      equipment_category: equipmentCategory,
      muscle_group: muscleGroup,
      other_muscles: otherMuscles ?? [],
    };

    return await hevyApiCall<ExerciseTemplate>(
      { apiKey: context.auth.secret_text },
      HttpMethod.POST,
      '/exercise_templates',
      { exercise_template: body },
    );
  },
});
