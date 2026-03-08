import { createAction } from '@activepieces/pieces-framework';
import { HttpMethod } from '@activepieces/pieces-common';
import { hevyAuth } from '../../auth';
import { hevyApiCall } from '../../common/client';
import { paginationProps } from '../../common/props';
import { WorkoutsResponse } from '../../common/types';

export const listWorkouts = createAction({
  name: 'list_workouts',
  displayName: 'List Workouts',
  description: 'Retrieve a paginated list of workouts from your Hevy account',
  auth: hevyAuth,
  props: {
    page: paginationProps.page,
    pageSize: paginationProps.pageSize,
  },
  async run(context) {
    const { page, pageSize } = context.propsValue;
    return await hevyApiCall<WorkoutsResponse>(
      { apiKey: context.auth.secret_text },
      HttpMethod.GET,
      '/workouts',
      undefined,
      {
        page: String(page ?? 1),
        page_size: String(Math.min(pageSize ?? 10, 10)),
      },
    );
  },
});
