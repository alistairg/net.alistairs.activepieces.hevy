import { createTrigger, TriggerStrategy } from '@activepieces/pieces-framework';
import { HttpMethod } from '@activepieces/pieces-common';
import { hevyAuth } from '../auth';
import { hevyApiCall } from '../common/client';
import { WorkoutEventsResponse, Workout } from '../common/types';

export const newWorkout = createTrigger({
  name: 'new_workout',
  displayName: 'New or Updated Workout',
  description: 'Triggers when a workout is created, updated, or deleted in Hevy',
  auth: hevyAuth,
  type: TriggerStrategy.POLLING,
  props: {},
  sampleData: {
    type: 'updated',
    workout: {
      id: 'abc123',
      title: 'Morning Workout',
      description: '',
      start_time: '2024-01-15T10:00:00Z',
      end_time: '2024-01-15T11:00:00Z',
      is_private: false,
      exercises: [],
      created_at: '2024-01-15T11:00:00Z',
      updated_at: '2024-01-15T11:00:00Z',
    },
  },

  async onEnable(context) {
    await context.store.put('lastPollTime', new Date().toISOString());
  },

  async onDisable(context) {
    await context.store.delete('lastPollTime');
  },

  async run(context) {
    const lastPollTime =
      (await context.store.get<string>('lastPollTime')) ??
      new Date(0).toISOString();

    const events: WorkoutEventsResponse['events'] = [];
    let page = 1;
    let pageCount = 1;

    do {
      const response = await hevyApiCall<WorkoutEventsResponse>(
        { apiKey: context.auth.secret_text },
        HttpMethod.GET,
        '/workouts/events',
        undefined,
        {
          since: lastPollTime,
          page: String(page),
          page_size: '10',
        },
      );
      events.push(...response.events);
      pageCount = response.page_count;
      page++;
    } while (page <= pageCount);

    if (events.length === 0) {
      return [];
    }

    await context.store.put('lastPollTime', new Date().toISOString());

    const results = [];
    for (const event of events) {
      if (event.type === 'deleted') {
        results.push({ type: 'deleted', workout_id: event.workout_id });
      } else {
        try {
          const workout = await hevyApiCall<Workout>(
            { apiKey: context.auth.secret_text },
            HttpMethod.GET,
            `/workouts/${event.workout_id}`,
          );
          results.push({ type: event.type, workout });
        } catch {
          results.push({ type: event.type, workout_id: event.workout_id });
        }
      }
    }

    return results;
  },

  async test(context) {
    const response = await hevyApiCall<{ workouts: Workout[] }>(
      { apiKey: context.auth.secret_text },
      HttpMethod.GET,
      '/workouts',
      undefined,
      { page: '1', page_size: '5' },
    );
    return response.workouts.map((w) => ({ type: 'updated' as const, workout: w }));
  },
});
