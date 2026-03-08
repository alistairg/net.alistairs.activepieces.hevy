import { createAction } from '@activepieces/pieces-framework';
import { HttpMethod } from '@activepieces/pieces-common';
import { hevyAuth } from '../../auth';
import { hevyApiCall } from '../../common/client';
import { paginationProps } from '../../common/props';
import { ExerciseTemplatesResponse } from '../../common/types';

export const listExerciseTemplates = createAction({
  name: 'list_exercise_templates',
  displayName: 'List Exercise Templates',
  description: 'Retrieve a paginated list of exercise templates from your Hevy account',
  auth: hevyAuth,
  props: {
    page: paginationProps.page,
    pageSize: paginationProps.pageSize,
  },
  async run(context) {
    const { page, pageSize } = context.propsValue;
    return await hevyApiCall<ExerciseTemplatesResponse>(
      { apiKey: context.auth.secret_text },
      HttpMethod.GET,
      '/exercise_templates',
      undefined,
      {
        page: String(page ?? 1),
        page_size: String(Math.min(pageSize ?? 20, 100)),
      },
    );
  },
});
