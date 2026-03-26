import { format } from 'date-fns';
import { Dumbbell } from 'lucide-react';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DatePicker } from './_components/DatePicker';

const MOCK_WORKOUTS = [
  {
    id: '1',
    name: 'Push Day',
    exercises: [
      {
        name: 'Bench Press',
        sets: [
          { reps: 8, weight: 80 },
          { reps: 8, weight: 80 },
          { reps: 6, weight: 85 },
        ],
      },
      {
        name: 'Overhead Press',
        sets: [
          { reps: 10, weight: 50 },
          { reps: 10, weight: 50 },
        ],
      },
      {
        name: 'Tricep Pushdown',
        sets: [
          { reps: 12, weight: 30 },
          { reps: 12, weight: 30 },
        ],
      },
    ],
  },
];

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ date?: string }>;
}) {
  const { date: dateParam } = await searchParams;

  const date = dateParam ? new Date(dateParam) : new Date();

  return (
    <div className="mx-auto max-w-2xl space-y-6 px-4 py-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold tracking-tight">My Workouts</h1>
        <DatePicker date={date} />
      </div>

      <section className="space-y-4">
        {MOCK_WORKOUTS.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No workouts logged for this day.
          </p>
        ) : (
          MOCK_WORKOUTS.map((workout) => (
            <Card key={workout.id}>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Dumbbell className="size-4 text-muted-foreground" />
                  {workout.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {workout.exercises.map((exercise) => (
                  <div key={exercise.name}>
                    <p className="mb-1 text-sm font-medium">{exercise.name}</p>
                    <div className="flex flex-wrap gap-2">
                      {exercise.sets.map((set, i) => (
                        <span
                          key={i}
                          className="rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground"
                        >
                          {set.reps} × {set.weight} kg
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          ))
        )}
      </section>
    </div>
  );
}
