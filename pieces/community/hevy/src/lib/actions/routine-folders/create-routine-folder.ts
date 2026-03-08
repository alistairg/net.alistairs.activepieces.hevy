import { createAction, Property } from '@activepieces/pieces-framework';
import { HttpMethod } from '@activepieces/pieces-common';
import { hevyAuth } from '../../auth';
import { hevyApiCall } from '../../common/client';
import { RoutineFolder } from '../../common/types';

export const createRoutineFolder = createAction({
  name: 'create_routine_folder',
  displayName: 'Create Routine Folder',
  description: 'Create a new routine folder. It will be created at index 0.',
  auth: hevyAuth,
  props: {
    title: Property.ShortText({
      displayName: 'Title',
      description: 'Title of the routine folder',
      required: true,
    }),
  },
  async run(context) {
    return await hevyApiCall<RoutineFolder>(
      { apiKey: context.auth.secret_text },
      HttpMethod.POST,
      '/routine_folders',
      { routine_folder: { title: context.propsValue.title } },
    );
  },
});
