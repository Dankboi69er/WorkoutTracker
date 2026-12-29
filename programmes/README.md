# Sharing programmes

Open Plan → Browse or import programmes to preview a GitHub programme or select a JSON file. Choose a start date and add it. Open the programme and tap Set active when ready. Existing workouts and the previous cycle remain on the device.

To create a file, open a programme, choose Manage programme and Export programme. The file includes the planned targets, resistance, exercise names and custom instructions. Check for private details before posting publicly. Recorded sets, weigh-ins, goals and workout notes stay on the device.

To publish a new programme, add a JSON file here and add its filename to index.json in the same commit. Use filenames with letters, digits, underscores and hyphens. Use starter.json as a model or supply an exported programme to ChatGPT. Keep the same id and increase revision to publish a new edition. A new edition can be added separately. Browse once online after publication to refresh the offline catalogue.

Format 1 uses a unique id, integer revision, name, weeks (1–52), and days. Each day has a week starting at 1, a day starting at 0, a whole-number rpe and items. Each item needs a move, sets and target. Variant defaults to 0. Use fixed for fixed targets. The start date anchors evenly spaced training days. Edit Training days to choose specific weekdays.

## Exercise keys

| Move | Variant | Exercise |
|---|---|---|
| backSquat | 0 | Back squat |
| pullapart | 0 | Band pull-apart |
| squat | 2 | Band squat |
| bench | 0 | Bench press |
| barRow | 0 | Bent-over row |
| bird | 0 | Bird dog |
| squat | 0 | Bodyweight squat |
| calf | 0 | Calf raise |
| chair | 0 | Chair squat |
| chestpress | 0 | Chest press |
| deadbug | 0 | Dead bug |
| deadlift | 0 | Deadlift |
| curl | 0 | Dumbbell biceps curl |
| floorpress | 0 | Dumbbell floor press |
| lunge | 2 | Dumbbell reverse lunge |
| rdl | 0 | Dumbbell Romanian deadlift |
| press | 0 | Dumbbell shoulder press |
| plank | 0 | Forearm plank |
| bridge | 0 | Glute bridge |
| squat | 3 | Goblet squat |
| incline | 0 | Incline push-up |
| push | 0 | Knee push-up |
| side | 0 | Knee side plank |
| pulldown | 0 | Lat pulldown |
| raise | 0 | Lateral raise |
| legpress | 0 | Leg press |
| dbrow | 0 | One-arm dumbbell row |
| squat | 1 | Paused bodyweight squat |
| lunge | 1 | Paused reverse lunge |
| push | 1 | Regular push-up |
| lunge | 0 | Reverse lunge |
| row | 0 | Seated band row |
| side | 1 | Side plank |
| bridge | 1 | Single-leg glute bridge |
| split | 0 | Split squat |
| pushdown | 0 | Triceps pushdown |
| bridge | 2 | Weighted glute bridge |
