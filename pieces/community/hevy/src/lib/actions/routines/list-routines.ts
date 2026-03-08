import { createAction } from '@activepieces/pieces-framework';
import { HttpMethod } from '@activepieces/pieces-common';
import { hevyAuth } from '../../auth';
import { hevyApiCall } from '../../common/client';
import { paginationProps } from '../../common/props';
import { RoutinesResponse } from '../../common/types';

export const listRoutines = createAction({
  name: 'list_routines',
  displayName: 'List Routines',
  description: 'Retrieve a paginated list of routines from your Hevy account',
  auth: hevyAuth,
  props: {
    page: paginationProps.page,
    pageSize: paginationProps.pageSize,
  },
  async run(context) {
    const { page, pageSize } = context.propsValue;
    return await hevyApiCall<RoutinesResponse>(
      { apiKey: context.auth.secret_text },
      HttpMethod.GET,
      '/routines',
      undefined,
      {
        page: String(page ?? 1),
        page_size: String(Math.min(pageSize ?? 10, 10)),
      },
    );
  },
});
