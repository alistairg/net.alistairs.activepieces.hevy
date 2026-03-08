import { createAction, Property } from '@activepieces/pieces-framework';
import { HttpMethod } from '@activepieces/pieces-common';
import { hevyAuth } from '../../auth';
import { hevyApiCall } from '../../common/client';
import { hevyPaginatedApiCall } from '../../common/client';
import { RoutineFolder } from '../../common/types';

export const getRoutineFolder = createAction({
  name: 'get_routine_folder',
  displayName: 'Get Routine Folder',
  description: 'Get a single routine folder by its ID',
  auth: hevyAuth,
  props: {
    folderId: Property.Dropdown({
      displayName: 'Routine Folder',
      description: 'Select a routine folder',
      required: true,
      refreshers: [],
      auth: hevyAuth,
      options: async ({ auth }) => {
        if (!auth) {
          return { disabled: true, placeholder: 'Connect your Hevy account first', options: [] };
        }
        const folders = await hevyPaginatedApiCall<RoutineFolder>(
          { apiKey: auth.secret_text },
          '/routine_folders',
          'routine_folders',
          { page_size: '10' },
        );
        return {
          disabled: false,
          options: folders.map((f) => ({ label: f.title, value: String(f.id) })),
        };
      },
    }),
  },
  async run(context) {
    return await hevyApiCall<RoutineFolder>(
      { apiKey: context.auth.secret_text },
      HttpMethod.GET,
      `/routine_folders/${context.propsValue.folderId}`,
    );
  },
});
