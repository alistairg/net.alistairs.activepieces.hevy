import { createAction, Property } from '@activepieces/pieces-framework';
import { HttpMethod } from '@activepieces/pieces-common';
import { hevyAuth } from '../../auth';
import { hevyApiCall } from '../../common/client';
import { exerciseTemplateDropdown, paginationProps } from '../../common/props';

export const getExerciseHistory = createAction({
  name: 'get_exercise_history',
  displayName: 'Get Exercise History',
  description: 'Get the workout history for a specific exercise template',
  auth: hevyAuth,
  props: {
    exerciseTemplateId: exerciseTemplateDropdown,
    page: paginationProps.page,
    pageSize: paginationProps.pageSize,
    startDate: Property.DateTime({
      displayName: 'Start Date',
      description: 'Filter history from this date (ISO 8601)',
      required: false,
    }),
    endDate: Property.DateTime({
      displayName: 'End Date',
      description: 'Filter history until this date (ISO 8601)',
      required: false,
    }),
  },
  async run(context) {
    const { exerciseTemplateId, page, pageSize, startDate, endDate } =
      context.propsValue;

    const queryParams: Record<string, string> = {
      page: String(page ?? 1),
      page_size: String(Math.min(pageSize ?? 10, 10)),
    };
    if (startDate) queryParams['start_date'] = startDate;
    if (endDate) queryParams['end_date'] = endDate;

    return await hevyApiCall<unknown>(
      { apiKey: context.auth.secret_text },
      HttpMethod.GET,
      `/exercise_templates/${exerciseTemplateId}/history`,
      undefined,
      queryParams,
    );
  },
});
