import { createAction } from '@activepieces/pieces-framework';
import { HttpMethod } from '@activepieces/pieces-common';
import { hevyAuth } from '../../auth';
import { hevyApiCall } from '../../common/client';
import { exerciseTemplateDropdown } from '../../common/props';
import { ExerciseTemplate } from '../../common/types';

export const getExerciseTemplate = createAction({
  name: 'get_exercise_template',
  displayName: 'Get Exercise Template',
  description: 'Get a single exercise template by its ID',
  auth: hevyAuth,
  props: {
    exerciseTemplateId: exerciseTemplateDropdown,
  },
  async run(context) {
    return await hevyApiCall<ExerciseTemplate>(
      { apiKey: context.auth.secret_text },
      HttpMethod.GET,
      `/exercise_templates/${context.propsValue.exerciseTemplateId}`,
    );
  },
});
