# Hevy Piece for Activepieces

## Project Overview
A community piece for [Activepieces](https://www.activepieces.com/) that integrates with the [Hevy](https://hevy.com) workout tracking API. Hevy is a fitness app for tracking workouts, exercises, and routines. This piece exposes all published Hevy v1 API endpoints as strongly-typed actions and triggers within Activepieces.

**Goal:** Publish-ready community piece following all Activepieces conventions.

## Tech Stack
- **Language:** TypeScript (strict mode)
- **Framework:** `@activepieces/pieces-framework`, `@activepieces/pieces-common`
- **Build:** Runs within the Activepieces monorepo build system (Nx/Turbo)
- **Package name:** `@activepieces/piece-hevy`
- **Node:** >=18

## Hevy API Reference

### Authentication
- **Type:** API Key (header-based)
- **Header:** `api-key: <key>`
- **Base URL:** `https://api.hevyapp.com/v1`
- **Requirement:** Hevy PRO subscription
- **Docs:** https://api.hevyapp.com/docs/

### Rate Limits
- Not explicitly documented; implement conservative request handling

### Endpoints (Complete List)

#### Workouts
| Method | Path | Description |
|--------|------|-------------|
| GET | `/v1/workouts` | List workouts (paginated: page, page_size max 10) |
| GET | `/v1/workouts/{workoutId}` | Get single workout |
| POST | `/v1/workouts` | Create workout |
| PUT | `/v1/workouts/{workoutId}` | Update workout |
| GET | `/v1/workouts/count` | Get total workout count |
| GET | `/v1/workouts/events` | List workout events since date (page_size max 10) |

#### Exercise Templates
| Method | Path | Description |
|--------|------|-------------|
| GET | `/v1/exercise_templates` | List exercise templates (paginated: page_size max 100) |
| GET | `/v1/exercise_templates/{exerciseTemplateId}` | Get single exercise template |
| POST | `/v1/exercise_templates` | Create custom exercise template |

#### Exercise History
| Method | Path | Description |
|--------|------|-------------|
| GET | `/v1/exercise_templates/{exerciseTemplateId}/history` | Get exercise history (optional start_date, end_date) |

#### Routines
| Method | Path | Description |
|--------|------|-------------|
| GET | `/v1/routines` | List routines (paginated: page_size max 10) |
| GET | `/v1/routines/{routineId}` | Get single routine |
| POST | `/v1/routines` | Create routine |
| PUT | `/v1/routines/{routineId}` | Update routine |

#### Routine Folders
| Method | Path | Description |
|--------|------|-------------|
| GET | `/v1/routine_folders` | List routine folders (paginated: page_size max 10) |
| GET | `/v1/routine_folders/{folderId}` | Get single folder |
| POST | `/v1/routine_folders` | Create folder |

### Data Models

#### Set (Workout)
```typescript
{
  type: 'warmup' | 'normal' | 'failure' | 'dropset';  // required
  weight_kg?: number | null;
  reps?: number | null;
  distance_meters?: number | null;
  duration_seconds?: number | null;
  custom_metric?: number | null;
  rpe?: 6 | 7 | 7.5 | 8 | 8.5 | 9 | 9.5 | 10 | null;
}
```

#### Set (Routine) — extends workout set with:
```typescript
{
  rep_range?: { start?: number | null; end?: number | null } | null;
  // No rpe field in routine sets
}
```

#### Exercise (in Workout)
```typescript
{
  title: string;                    // required
  exercise_template_id: string;    // required
  sets: WorkoutSet[];              // required
  notes?: string | null;
  superset_id?: number | null;
}
```

#### Exercise (in Routine) — differs from workout:
```typescript
{
  exercise_template_id: string;    // required (no title field)
  sets: RoutineSet[];              // required
  notes?: string | null;
  superset_id?: number | null;
  rest_seconds?: number | null;    // routine-only field
}
```

#### Workout
```typescript
{
  title: string;                   // required
  start_time: string;             // ISO 8601, required
  end_time: string;               // ISO 8601, required
  exercises: WorkoutExercise[];   // required
  description?: string | null;
  is_private?: boolean;           // default: false
  routine_id?: string | null;
}
```

#### Routine
```typescript
{
  title: string;                   // required
  exercises: RoutineExercise[];   // required
  notes?: string | null;
  folder_id?: number | null;      // null = default "My Routines"
}
```

#### Exercise Template
```typescript
{
  title: string;                   // required
  exercise_type: 'weight_reps' | 'reps_only' | 'bodyweight_reps' | 'bodyweight_assisted_reps' | 'duration' | 'weight_duration' | 'distance_duration' | 'short_distance_weight';
  equipment_category: 'none' | 'barbell' | 'dumbbell' | 'kettlebell' | 'machine' | 'plate' | 'resistance_band' | 'suspension' | 'other';
  muscle_group: MuscleGroup;      // see enum below
  other_muscles?: MuscleGroup[];
}
```

#### MuscleGroup Enum
```
abdominals | shoulders | biceps | triceps | forearms | quadriceps |
hamstrings | calves | glutes | abductors | adductors | lats |
upper_back | traps | lower_back | chest | cardio | neck |
full_body | other
```

## Directory Structure

```
pieces/community/hevy/
├── src/
│   ├── index.ts                          # createPiece() entry point
│   └── lib/
│       ├── auth.ts                       # API key auth definition
│       ├── common/
│       │   ├── client.ts                 # Typed HTTP client wrapper
│       │   ├── props.ts                  # Reusable dynamic dropdowns
│       │   ├── types.ts                  # All TypeScript interfaces/enums
│       │   └── constants.ts              # API base URL, pagination defaults
│       ├── actions/
│       │   ├── workouts/
│       │   │   ├── list-workouts.ts
│       │   │   ├── get-workout.ts
│       │   │   ├── create-workout.ts
│       │   │   ├── update-workout.ts
│       │   │   └── get-workout-count.ts
│       │   ├── exercises/
│       │   │   ├── list-exercise-templates.ts
│       │   │   ├── get-exercise-template.ts
│       │   │   ├── create-exercise-template.ts
│       │   │   └── get-exercise-history.ts
│       │   ├── routines/
│       │   │   ├── list-routines.ts
│       │   │   ├── get-routine.ts
│       │   │   ├── create-routine.ts
│       │   │   └── update-routine.ts
│       │   └── routine-folders/
│       │       ├── list-routine-folders.ts
│       │       ├── get-routine-folder.ts
│       │       └── create-routine-folder.ts
│       └── triggers/
│           └── new-workout.ts            # Polling trigger via /workouts/events
├── package.json
├── tsconfig.json
└── project.json
```

## Implementation Plan

### Phase 1: Scaffolding
1. Initialize package.json with correct dependencies
2. Set up tsconfig.json
3. Create auth.ts with SECRET_TEXT auth (api-key header)
4. Create common/constants.ts, common/types.ts

### Phase 2: HTTP Client & Shared Utilities
1. Build typed API client in common/client.ts using httpClient from pieces-common
2. Build reusable dropdown props in common/props.ts (exercise template picker, routine picker, etc.)

### Phase 3: Actions (all 15 endpoints)
Implement each action with:
- Descriptive displayName and description
- Strongly-typed props using Property builders
- Dynamic dropdowns where IDs are needed (exercise templates, routines, folders)
- Proper error handling
- Sample data for testing

### Phase 4: Triggers
1. Polling trigger for new/updated workouts using `/workouts/events`

### Phase 5: Polish & Publish
1. Add piece logo (Hevy brand icon)
2. Final testing
3. Submit PR to activepieces/activepieces repo

## Conventions & Rules

### Code Style
- Use `createAction()` and `createTrigger()` from `@activepieces/pieces-framework`
- Use `httpClient` and `HttpMethod` from `@activepieces/pieces-common`
- All action/trigger names use snake_case: `list_workouts`, `create_routine`
- All property keys use camelCase: `workoutId`, `exerciseTemplateId`
- Export all actions/triggers as named exports
- Keep each action in its own file
- Use `Property.ShortText()`, `Property.Number()`, `Property.StaticDropdown()`, `Property.DynamicProperties()` etc.

### Auth Pattern
```typescript
PieceAuth.SecretText({
  displayName: 'API Key',
  description: 'Your Hevy API key (requires Hevy PRO). Get it from https://hevy.com/settings?developer',
  required: true,
})
```

### API Client Pattern
- All API calls go through a shared client that:
  - Sets `api-key` header from auth context
  - Sets `Content-Type: application/json`
  - Uses base URL constant
  - Returns typed responses
  - Handles pagination where needed

### Dynamic Dropdowns
- Exercise template picker: fetches from `/exercise_templates` with pagination
- Routine picker: fetches from `/routines`
- Routine folder picker: fetches from `/routine_folders`
- These are defined once in `common/props.ts` and reused across actions

### Error Handling
- Let httpClient throw on non-2xx responses (framework handles display)
- Validate required fields via Property `required: true`

### Testing
- Each action should have meaningful `sampleData` in its definition
- Test with real Hevy API key during development

## Actions Summary

| # | Action | API | Props |
|---|--------|-----|-------|
| 1 | List Workouts | GET /workouts | page, pageSize |
| 2 | Get Workout | GET /workouts/{id} | workoutId (dropdown or text) |
| 3 | Create Workout | POST /workouts | title, startTime, endTime, exercises[], description, isPrivate |
| 4 | Update Workout | PUT /workouts/{id} | workoutId, title, startTime, endTime, exercises[], description, isPrivate |
| 5 | Get Workout Count | GET /workouts/count | (none) |
| 6 | List Exercise Templates | GET /exercise_templates | page, pageSize |
| 7 | Get Exercise Template | GET /exercise_templates/{id} | exerciseTemplateId (dropdown) |
| 8 | Create Exercise Template | POST /exercise_templates | title, exerciseType, equipmentCategory, muscleGroup, otherMuscles |
| 9 | Get Exercise History | GET /exercise_templates/{id}/history | exerciseTemplateId (dropdown), startDate, endDate |
| 10 | List Routines | GET /routines | page, pageSize |
| 11 | Get Routine | GET /routines/{id} | routineId (dropdown or text) |
| 12 | Create Routine | POST /routines | title, exercises[], notes, folderId |
| 13 | Update Routine | PUT /routines/{id} | routineId, title, exercises[], notes |
| 14 | List Routine Folders | GET /routine_folders | page, pageSize |
| 15 | Get Routine Folder | GET /routine_folders/{id} | folderId (dropdown or text) |
| 16 | Create Routine Folder | POST /routine_folders | title |

## Triggers Summary

| # | Trigger | Strategy | Description |
|---|---------|----------|-------------|
| 1 | New/Updated Workout | POLLING | Polls `/workouts/events` for new workout events since last check |

## Notes
- Hevy API is in early development - no stability guarantees from Hevy
- API key auth requires Hevy PRO subscription
- All timestamps are ISO 8601 format
- Weights are always in kg (Hevy API standard)
- The exercises[] JSON prop for create/update workout/routine is the most complex input - use Property.Json() with clear description and example
