# Report calculations

Reports use finished and partial workouts. Best sets use reps or seconds as entered. Totals count both sides for per-side and per-leg entries. Each listed muscle receives one set credit. The same set can train multiple muscles. Goals use the available history and are recalculated after edits.

External volume uses weight in kilograms times repetitions. Use total load or mark paired dumbbells as “kg each”. The tracker converts pounds and doubles explicit per-hand weights on paired dumbbell exercises. For a one-arm row it counts each side. Unlabelled weights with a unit are counted as logged.

Bodyweight volume is a tracking estimate. Squats, lunges, calf raises and their listed standing variations count the workout bodyweight once per rep. Regular and knee push-ups use approximate initial support fractions of 0.664 and 0.529 from [Gouvali & Boudolos](https://pubmed.ncbi.nlm.nih.gov/15705025/). These conventions do not measure mechanical work. Missing bodyweight, unsupported movements, timed holds and band tension contribute no estimated kilograms. Combined volume sums available components. Only compare like exercise mixes.

Relative strength divides logged external kilograms by the workout bodyweight. Estimated 1RM uses the existing Program 5 lookup for supported RPE and rep pairs up to 12 reps. Historical recommendations begin with newly logged sets. The percent change graph compares the best rep count or duration with the first matching workout in the selected period.

Powerlifting scores use same-date squat, bench and deadlift results with the same recorded bodyweight. Recorded singles and chart estimates have separate views. [DOTS coefficients](https://gitlab.com/openpowerlifting/opl-data/-/issues/2727) and [original Wilks](https://gitlab.com/openpowerlifting/opl-data/-/blob/main/crates/coefficients/src/wilks.rs) are applied to the total. The P90 benchmark is for 18–35-year-old competitors in drug-tested raw powerlifting only, from [van den Hoek et al.](https://pubmed.ncbi.nlm.nih.gov/39060209/). A personal percentile cannot be inferred from this single reference.
