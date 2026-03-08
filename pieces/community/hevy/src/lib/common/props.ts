import { Property } from '@activepieces/pieces-framework';
import { hevyAuth } from '../auth';
import { hevyPaginatedApiCall } from './client';
import { ExerciseTemplate, Routine, RoutineFolder } from './types';

export const exerciseTemplateDropdown = Property.Dropdown({
  displayName: 'Exercise Template',
  description: 'Select an exercise template',
  required: true,
  refreshers: [],
  auth: hevyAuth,
  options: async ({ auth }) => {
    if (!auth) {
      return { disabled: true, placeholder: 'Connect your Hevy account first', options: [] };
    }
    const templates = await hevyPaginatedApiCall<ExerciseTemplate>(
      { apiKey: auth.secret_text },
      '/exercise_templates',
      'exercise_templates',
      { page_size: '100' },
    );
    return {
      disabled: false,
      options: templates.map((t) => ({ label: t.title, value: t.id })),
    };
  },
});

export const routineDropdown = Property.Dropdown({
  displayName: 'Routine',
  description: 'Select a routine',
  required: true,
  refreshers: [],
  auth: hevyAuth,
  options: async ({ auth }) => {
    if (!auth) {
      return { disabled: true, placeholder: 'Connect your Hevy account first', options: [] };
    }
    const routines = await hevyPaginatedApiCall<Routine>(
      { apiKey: auth.secret_text },
      '/routines',
      'routines',
      { page_size: '10' },
    );
    return {
      disabled: false,
      options: routines.map((r) => ({ label: r.title, value: r.id })),
    };
  },
});

export const routineFolderDropdown = Property.Dropdown({
  displayName: 'Routine Folder',
  description: 'Select a routine folder',
  required: false,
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
});

export const paginationProps = {
  page: Property.Number({
    displayName: 'Page',
    description: 'Page number (1 or greater)',
    required: false,
    defaultValue: 1,
  }),
  pageSize: Property.Number({
    displayName: 'Page Size',
    description: 'Number of items per page',
    required: false,
    defaultValue: 10,
  }),
};
