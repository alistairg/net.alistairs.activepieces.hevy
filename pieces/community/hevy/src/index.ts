import { createPiece } from '@activepieces/pieces-framework';
import { PieceCategory } from '@activepieces/shared';
import { hevyAuth } from './lib/auth';

// Workout actions
import { listWorkouts } from './lib/actions/workouts/list-workouts';
import { getWorkout } from './lib/actions/workouts/get-workout';
import { createWorkout } from './lib/actions/workouts/create-workout';
import { updateWorkout } from './lib/actions/workouts/update-workout';
import { getWorkoutCount } from './lib/actions/workouts/get-workout-count';

// Exercise actions
import { listExerciseTemplates } from './lib/actions/exercises/list-exercise-templates';
import { getExerciseTemplate } from './lib/actions/exercises/get-exercise-template';
import { createExerciseTemplate } from './lib/actions/exercises/create-exercise-template';
import { getExerciseHistory } from './lib/actions/exercises/get-exercise-history';

// Routine actions
import { listRoutines } from './lib/actions/routines/list-routines';
import { getRoutine } from './lib/actions/routines/get-routine';
import { createRoutine } from './lib/actions/routines/create-routine';
import { updateRoutine } from './lib/actions/routines/update-routine';

// Routine folder actions
import { listRoutineFolders } from './lib/actions/routine-folders/list-routine-folders';
import { getRoutineFolder } from './lib/actions/routine-folders/get-routine-folder';
import { createRoutineFolder } from './lib/actions/routine-folders/create-routine-folder';

// Triggers
import { newWorkout } from './lib/triggers/new-workout';

export const hevy = createPiece({
  displayName: 'Hevy',
  description: 'Workout tracking with Hevy - log workouts, manage routines, and track exercise history',
  auth: hevyAuth,
  minimumSupportedRelease: '0.36.1',
  logoUrl: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAARGVYSWZNTQAqAAAACAABh2kABAAAAAEAAAAaAAAAAAADoAEAAwAAAAEAAQAAoAIABAAAAAEAAAAwoAMABAAAAAEAAAAwAAAAANs3bAwAAAT0SURBVGgF7VhZKHVfFF+mzzxFIZSxDKWEzwPyIEpEKZ6UpHigSHnxhrwaSohSPBjzpkQkXgxRipK5zGXOPK5vrf13dLj3cq5z+v59dXfde87da6/fXsPea7hmAID0+WeH+T8r+ZvgJgX+bw+aPGDygEoLmI6QSgOqZjd5QLUJVQKYPMAGtLKyEh+lxrSwsIBfv36BmZmZUhaD6ywNUr4g8Neurq4QGhoKcXFxEB0dLYQZGRmBvr4+uLq60sttbm4O8fHxkJubC56enrC+vg5TU1OwuLgIBwcH8PT0pJfvu0muRhV9HB0dMT09HRsaGnB2dhbPz8/x9fUVpfHw8IA1NTVoaWmpFy8pKQl3dnak5eJ5f3+Pq6ur2N3djYWFhejn56eX9wsZlQnv4uKCbW1teHt7+y7Ay8sLHh8fI1kRl5eXxfzu7i6GhYXpCEHHTAjJi5hnbGwMNzc3kZWWBuPNz8/j79+/dfhVK5Cfn4+Pj4/C4tvb29jf348lJSUYFRWF9vb2mJOTI+g3NzfIlv68obOzM05PTwtZu7q6BE9gYCBmZ2djU1MTLiws4N3dnaAPDAygjY2NDsZnzLffyjzQ3NwswFdWVjAyMhLZonLA1NRU5OPAHkpOTv5A43XsQT52PFpaWj7Q6W6gu7s7tre3C/ra2hr6+vp+WCPfS/6uKIzypbW2tiY+gNPTU9jY2NC5cGoiCt0jODk5ATpSYg+OanSPxPt3X4oU+AzynbBkxs8swBGIwycPFljf+A5XH8+PFNAHxEKxABwO9/b2dJYEBQWBj4+PmD88PNSh/3RCmZ8UoFMoBIpSMD4+DvwuDVYqIiICqqurwcPDA87OzmByclIiq35qpgBFJigtLf1wPDhZ5eXlQVFREfj7+wtaZ2cn0GVWLbgEoJkCDCidbTs7O0hLS4OysjKIjY0VZ//y8hI6OjqgtrYWKBxL+6t+aqoASxMeHg6VlZWQmZkJlB+EsBMTE1BfXy+OFyUu1ULLATRVgDKwsDJlUuBIRDkDKH9AT0+PCL/yjbV610wBri7Ly8uBhaeMKhRpbGwUOUMKq+wRSnJijkoPTXTQLIwGBARASkqKEIoKM6ioqBDVpiQ8R6Pi4mKgEgQKCgo0EZ5BNFOAYzyVAyJDDw0NCS/IpaRKFjIyMkTfYGtrKyepev+RApJV5TvzEeJs+/z8DNfX13KSeGcalwg89PF/NS+YDHwpVkAKkVwTUaWoAycX6iclAQM6ODgIXMaS4+lsJptQdIkZbGtrS7BxmGxtbYXR0VGRkLiwY4uzhZUKzmt5sEe8vb2BqltITEyErKwsMc+lyMXFhXhX8qWobA0ODsa5uTnS5b/BzcfR0RFS6YBVVVXY29srCFStYkxMjA4mnXscHh4Wa5aWlpByBVJ4RWorRRn+BotUaiC1nDr8pIihOYMEHQbutOrq6kTzQZlV2vPDc3BwELn11LchlRTvTYucibsy7s6on0ZKgDq9hj4saY7/FuDNFA92v5ubG3DS4gY9ISEBQkJCxPHhBp16YqCGRC8e5wEOpVwf8Z8CfFRmZmZEY08dGezv7xtdZhitwGfJuO7x8vISCrAAnMS+GmwALvKcnJyAemOgPwbea6iv+AzRVCtgCPhvzSsOo39LIGP3MSlgrMW0Xm/ygNYWNRbP5AFjLab1epMHtLaosXgmDxhrMa3X/wGeXkkMYKW/mAAAAABJRU5ErkJggg==',
  authors: ['Alistair Galbraith'],
  categories: [PieceCategory.PRODUCTIVITY],
  actions: [
    listWorkouts,
    getWorkout,
    createWorkout,
    updateWorkout,
    getWorkoutCount,
    listExerciseTemplates,
    getExerciseTemplate,
    createExerciseTemplate,
    getExerciseHistory,
    listRoutines,
    getRoutine,
    createRoutine,
    updateRoutine,
    listRoutineFolders,
    getRoutineFolder,
    createRoutineFolder,
  ],
  triggers: [newWorkout],
});
