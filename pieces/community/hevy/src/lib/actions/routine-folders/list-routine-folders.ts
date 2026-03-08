import { createAction } from '@activepieces/pieces-framework';
import { HttpMethod } from '@activepieces/pieces-common';
import { hevyAuth } from '../../auth';
import { hevyApiCall } from '../../common/client';
import { paginationProps } from '../../common/props';
import { RoutineFoldersResponse } from '../../common/types';

export const listRoutineFolders = createAction({
  name: 'list_routine_folders',
  displayName: 'List Routine Folders',
  description: 'Retrieve a paginated list of routine folders from your Hevy account',
  auth: hevyAuth,
  props: {
    page: paginationProps.page,
    pageSize: paginationProps.pageSize,
  },
  async run(context) {
    const { page, pageSize } = context.propsValue;
    return await hevyApiCall<RoutineFoldersResponse>(
      { apiKey: context.auth.secret_text },
      HttpMethod.GET,
      '/routine_folders',
      undefined,
      {
        page: String(page ?? 1),
        page_size: String(Math.min(pageSize ?? 10, 10)),
      },
    );
  },
});
