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
  logoUrl: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAACXBIWXMAAAEUAAABFAH7OeD/AAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAOdEVYdFNvZnR3YXJlAEZpZ21hnrGWYwAAAwFJREFUeAHVmY112jAQx//hdQBvUG0QOkHVDegEdScIncB0AugE0AnIBqYTkEyAOgHZIPGB9eKIk3WWBAm/9w4eRroPfZ7kGwxHtUI8NPKEdFT7bXAGdCNVI3Uj+0aeHakQz52jc9/ambd2oylaxziHOVliOJVA777VrTEAt1WkMoUcHaF/18g4pHgZobhrQEqdYKfyKZ0nKLWiEKbIYGfuKh0LKtkJtmhk0n67ZUqE0Uy9dSOz9ls6fHVX6bLH6QX4SaQQNw9Kpt6YCZLs7uAPYNGtsPUUKPx+sENhhrgA+tAe/7bdQm63LRHmUgFY1jgdHRh1nOnyH2EK5EMJyjyCsT/yVDa4Eka4Hricq8gdgCSxix16gwIwyGfERSGfPe8cOCe3zm+DBFKGENfaD4E6Cqeb4iPi7SUHsOn8XiEcQMU8u4fcnouiD41AntEDpQC0I9YIT84J4hNAr5+fkAa1+BdBuR9wcpeWFd5xDkih1HcFvod+I5HUHuhD4Zi/+E5Rf5Bhxz9XD9CxlOaGz3kDWeIXJHcP0DChIVP2lDGNfEOe65isAZDztBr1Hbw3jXxHJueJnEMo5PwvZGx5S64eoA2qb7z/xNtNLxs5ekDBPyFppaF9YoMzkaMHKs9zGjILnJnUHlDgV5yQ8/bqskaGbFgjPhcqmbqSC4HuJVoNGRoePxXzx0SodI3hyZli6khOaZqpp31DSHrsU85vSu5MoM44wd4JqXPAdeZfuErW65inlAA4RwwuyyGA2J2RCyDrLiuwB18ACh8PbwDXAjtkbQDG+eMWHw/WJxuAO4xoHwhll5fCd8Y43IDYALjlT+N4qiKZ4jSYnMshGN0aR8d34F+cHAKwydw9jsdAjjFenbd3QRTwZ6asQRx3rc6vHXuhBvrrPqDk6zlRFMKoDHa8iWJKEFvIqRPsrELKS/S/XPNJCTmTCP30Smk6wMbByFqofIbhrIS6t63+6EWDKtr3wu7bwsGt4jAD39I1+JXvhBvEQYppRTJIp8CrowYDdb4AKg7gUAILpAsAAAAASUVORK5CYII=',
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
