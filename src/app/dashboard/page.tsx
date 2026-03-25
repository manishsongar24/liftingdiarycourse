import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { db } from '@/db';
import { workouts, workoutExercises, exercises, sets } from '@/db/schema';
import { eq, and, gte, lt } from 'drizzle-orm';
import { DatePicker } from './_components/DatePicker';


type PageProps = {
  searchParams: Promise<{ date?: string }>;
};

export default async function DashboardPage({ searchParams }: PageProps) {
  const { userId } = await auth();
  if (!userId) redirect('/');

  const { date: dateParam } = await searchParams;
  const today = new Date().toISOString().split('T')[0];
  const selectedDate = dateParam ?? today;

  const dayStart = new Date(`${selectedDate}T00:00:00.000Z`);
  const dayEnd = new Date(`${selectedDate}T23:59:59.999Z`);

  const rows = await db
    .select({
      workoutId: workouts.id,
      workoutName: workouts.name,
      startedAt: workouts.startedAt,
      completedAt: workouts.completedAt,
      exerciseName: exercises.name,
      workoutExerciseId: workoutExercises.id,
      exerciseOrder: workoutExercises.order,
      setId: sets.id,
      setNumber: sets.setNumber,
      reps: sets.reps,
      weight: sets.weight,
    })
    .from(workouts)
    .leftJoin(workoutExercises, eq(workoutExercises.workoutId, workouts.id))
    .leftJoin(exercises, eq(exercises.id, workoutExercises.exerciseId))
    .leftJoin(sets, eq(sets.workoutExerciseId, workoutExercises.id))
    .where(
      and(
        eq(workouts.userId, userId),
        gte(workouts.startedAt, dayStart),
        lt(workouts.startedAt, dayEnd),
      ),
    )
    .orderBy(workouts.id, workoutExercises.order, sets.setNumber);

  // Group rows into workouts → exercises → sets
  type SetRow = { setId: number; setNumber: number; reps: number | null; weight: string | null };
  type ExerciseRow = { workoutExerciseId: number; exerciseName: string; order: number; sets: SetRow[] };
  type WorkoutRow = { workoutId: number; workoutName: string | null; startedAt: Date | null; completedAt: Date | null; exercises: ExerciseRow[] };

  const workoutMap = new Map<number, WorkoutRow>();

  for (const row of rows) {
    if (!workoutMap.has(row.workoutId)) {
      workoutMap.set(row.workoutId, {
        workoutId: row.workoutId,
        workoutName: row.workoutName,
        startedAt: row.startedAt,
        completedAt: row.completedAt,
        exercises: [],
      });
    }
    const workout = workoutMap.get(row.workoutId)!;

    if (row.workoutExerciseId == null) continue;

    let exercise = workout.exercises.find((e) => e.workoutExerciseId === row.workoutExerciseId);
    if (!exercise) {
      exercise = {
        workoutExerciseId: row.workoutExerciseId,
        exerciseName: row.exerciseName ?? 'Unknown',
        order: row.exerciseOrder,
        sets: [],
      };
      workout.exercises.push(exercise);
    }

    if (row.setId != null) {
      exercise.sets.push({
        setId: row.setId,
        setNumber: row.setNumber,
        reps: row.reps,
        weight: row.weight,
      });
    }
  }

  const workoutList = Array.from(workoutMap.values());

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <DatePicker date={selectedDate} />
      </div>

      {workoutList.length === 0 ? (
        <p className="text-gray-500">No workouts logged for this date.</p>
      ) : (
        <div className="space-y-6">
          {workoutList.map((workout) => (
            <div key={workout.workoutId} className="rounded-lg border border-gray-200 p-4 shadow-sm">
              <h2 className="mb-1 text-lg font-semibold">
                {workout.workoutName ?? `Workout #${workout.workoutId}`}
              </h2>
              {workout.startedAt && (
                <p className="mb-3 text-sm text-gray-500">
                  Started: {workout.startedAt.toLocaleTimeString()}
                  {workout.completedAt && ` · Completed: ${workout.completedAt.toLocaleTimeString()}`}
                </p>
              )}

              {workout.exercises.length === 0 ? (
                <p className="text-sm text-gray-400">No exercises recorded.</p>
              ) : (
                <div className="space-y-4">
                  {workout.exercises.map((exercise) => (
                    <div key={exercise.workoutExerciseId}>
                      <h3 className="font-medium">{exercise.exerciseName}</h3>
                      {exercise.sets.length > 0 && (
                        <table className="mt-1 w-full text-sm">
                          <thead>
                            <tr className="text-left text-gray-500">
                              <th className="pr-4">Set</th>
                              <th className="pr-4">Reps</th>
                              <th>Weight</th>
                            </tr>
                          </thead>
                          <tbody>
                            {exercise.sets.map((set) => (
                              <tr key={set.setId}>
                                <td className="pr-4">{set.setNumber}</td>
                                <td className="pr-4">{set.reps ?? '—'}</td>
                                <td>{set.weight ? `${set.weight} kg` : '—'}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
