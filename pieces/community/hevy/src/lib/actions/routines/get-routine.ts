import { createAction } from '@activepieces/pieces-framework';
import { HttpMethod } from '@activepieces/pieces-common';
import { hevyAuth } from '../../auth';
import { hevyApiCall } from '../../common/client';
import { routineDropdown } from '../../common/props';
import { Routine } from '../../common/types';

export const getRoutine = createAction({
  name: 'get_routine',
  displayName: 'Get Routine',
  description: 'Get a single routine by its ID',
  auth: hevyAuth,
  props: {
    routineId: routineDropdown,
  },
  async run(context) {
    return await hevyApiCall<Routine>(
      { apiKey: context.auth.secret_text },
      HttpMethod.GET,
      `/routines/${context.propsValue.routineId}`,
    );
  },
});
