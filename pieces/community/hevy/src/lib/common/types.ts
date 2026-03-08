// ---- Enums ----

export const SET_TYPES = ['warmup', 'normal', 'failure', 'dropset'] as const;
export type SetType = (typeof SET_TYPES)[number];

export const RPE_VALUES = [6, 7, 7.5, 8, 8.5, 9, 9.5, 10] as const;
export type RpeValue = (typeof RPE_VALUES)[number];

export const EXERCISE_TYPES = [
  'weight_reps',
  'reps_only',
  'bodyweight_reps',
  'bodyweight_assisted_reps',
  'duration',
  'weight_duration',
  'distance_duration',
  'short_distance_weight',
] as const;
export type ExerciseType = (typeof EXERCISE_TYPES)[number];

export const EQUIPMENT_CATEGORIES = [
  'none',
  'barbell',
  'dumbbell',
  'kettlebell',
  'machine',
  'plate',
  'resistance_band',
  'suspension',
  'other',
] as const;
export type EquipmentCategory = (typeof EQUIPMENT_CATEGORIES)[number];

export const MUSCLE_GROUPS = [
  'abdominals',
  'shoulders',
  'biceps',
  'triceps',
  'forearms',
  'quadriceps',
  'hamstrings',
  'calves',
  'glutes',
  'abductors',
  'adductors',
  'lats',
  'upper_back',
  'traps',
  'lower_back',
  'chest',
  'cardio',
  'neck',
  'full_body',
  'other',
] as const;
export type MuscleGroup = (typeof MUSCLE_GROUPS)[number];

// ---- API Response Types ----

export interface WorkoutSet {
  index: number;
  type: SetType;
  weight_kg: number | null;
  reps: number | null;
  distance_meters: number | null;
  duration_seconds: number | null;
  custom_metric: number | null;
  rpe: RpeValue | null;
}

export interface WorkoutExercise {
  index: number;
  title: string;
  exercise_template_id: string;
  notes: string;
  sets: WorkoutSet[];
  superset_id: number | null;
}

export interface Workout {
  id: string;
  title: string;
  description: string;
  start_time: string;
  end_time: string;
  is_private: boolean;
  routine_id: string | null;
  exercises: WorkoutExercise[];
  created_at: string;
  updated_at: string;
}

export interface RoutineSetRepRange {
  start: number | null;
  end: number | null;
}

export interface RoutineSet {
  index: number;
  type: SetType;
  weight_kg: number | null;
  reps: number | null;
  distance_meters: number | null;
  duration_seconds: number | null;
  custom_metric: number | null;
  rep_range: RoutineSetRepRange | null;
}

export interface RoutineExercise {
  index: number;
  exercise_template_id: string;
  notes: string;
  sets: RoutineSet[];
  superset_id: number | null;
  rest_seconds: number | null;
}

export interface Routine {
  id: string;
  title: string;
  notes: string;
  folder_id: number | null;
  exercises: RoutineExercise[];
  created_at: string;
  updated_at: string;
}

export interface ExerciseTemplate {
  id: string;
  title: string;
  exercise_type: ExerciseType;
  equipment_category: EquipmentCategory;
  muscle_group: MuscleGroup;
  other_muscles: MuscleGroup[];
  is_custom: boolean;
}

export interface RoutineFolder {
  id: number;
  title: string;
  index: number;
  created_at: string;
  updated_at: string;
}

export interface WorkoutEvent {
  id: string;
  type: 'updated' | 'deleted';
  workout_id: string;
  occurred_at: string;
}

// ---- Paginated Response ----

export interface PaginatedResponse<T> {
  page: number;
  page_count: number;
  [key: string]: unknown;
}

// Specific paginated responses with known data keys
export interface WorkoutsResponse {
  page: number;
  page_count: number;
  workouts: Workout[];
}

export interface ExerciseTemplatesResponse {
  page: number;
  page_count: number;
  exercise_templates: ExerciseTemplate[];
}

export interface RoutinesResponse {
  page: number;
  page_count: number;
  routines: Routine[];
}

export interface RoutineFoldersResponse {
  page: number;
  page_count: number;
  routine_folders: RoutineFolder[];
}

export interface WorkoutEventsResponse {
  page: number;
  page_count: number;
  events: WorkoutEvent[];
}

export interface WorkoutCountResponse {
  workout_count: number;
}

// ---- Request Body Types ----

export interface WorkoutSetInput {
  type: SetType;
  weight_kg?: number | null;
  reps?: number | null;
  distance_meters?: number | null;
  duration_seconds?: number | null;
  custom_metric?: number | null;
  rpe?: RpeValue | null;
}

export interface WorkoutExerciseInput {
  title: string;
  exercise_template_id: string;
  sets: WorkoutSetInput[];
  notes?: string | null;
  superset_id?: number | null;
}

export interface CreateWorkoutRequest {
  title: string;
  start_time: string;
  end_time: string;
  exercises: WorkoutExerciseInput[];
  description?: string | null;
  is_private?: boolean;
  routine_id?: string | null;
}

export interface UpdateWorkoutRequest extends CreateWorkoutRequest {}

export interface RoutineSetInput {
  type: SetType;
  weight_kg?: number | null;
  reps?: number | null;
  distance_meters?: number | null;
  duration_seconds?: number | null;
  custom_metric?: number | null;
  rep_range?: RoutineSetRepRange | null;
}

export interface RoutineExerciseInput {
  exercise_template_id: string;
  sets: RoutineSetInput[];
  notes?: string | null;
  superset_id?: number | null;
  rest_seconds?: number | null;
}

export interface CreateRoutineRequest {
  title: string;
  exercises: RoutineExerciseInput[];
  notes?: string | null;
  folder_id?: number | null;
}

export interface UpdateRoutineRequest {
  title: string;
  exercises: RoutineExerciseInput[];
  notes?: string | null;
}

export interface CreateExerciseTemplateRequest {
  title: string;
  exercise_type: ExerciseType;
  equipment_category: EquipmentCategory;
  muscle_group: MuscleGroup;
  other_muscles?: MuscleGroup[];
}

export interface CreateRoutineFolderRequest {
  title: string;
}
