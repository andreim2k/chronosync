
import { Suspense } from 'react';
import { ClockPage } from '@/components/clock-page';
import { Skeleton } from '@/components/ui/skeleton';

export default function Home() {
  const now = new Date();
  return (
    <Suspense fallback={<LoadingState />}>
      <ClockPage initialTime={now.toISOString()} />
    </Suspense>
  );
}

function LoadingState() {
  return (
    <div className="flex min-h-screen flex-col items-center p-4 sm:p-12 md:p-24 bg-background text-foreground">
      <div className="z-10 w-full max-w-5xl items-center justify-between font-mono text-sm lg:flex mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight bg-gradient-to-r from-primary to-purple-400 text-transparent bg-clip-text mb-4 lg:mb-0">
          ChronoSync
        </h1>
        <div className="mt-4 lg:mt-0">
          <Skeleton className="h-10 w-[300px]" />
        </div>
      </div>
      <div className="w-full max-w-5xl grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <Skeleton className="h-40 w-full rounded-2xl" />
        <Skeleton className="h-40 w-full rounded-2xl" />
        <Skeleton className="h-40 w-full rounded-2xl" />
      </div>
      <Skeleton className="mt-12 h-20 w-full max-w-5xl rounded-lg" />
    </div>
  )
}
