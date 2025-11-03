import { ClockDisplay } from "@/components/clock-display";
import { TimezoneSelector } from "@/components/timezone-selector";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { TimezoneDetector } from "@/components/timezone-detector";
import { ChronoSyncIcon } from "@/components/chronosync-icon";

export const dynamic = "force-dynamic";

export default function Home({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  let timezones = Array.isArray(searchParams.tz)
    ? searchParams.tz
    : searchParams.tz
    ? [searchParams.tz]
    : [];

  if (timezones.length === 0) {
    return <TimezoneDetector />;
  }

  const uniqueTimezones = [...new Set(timezones)];
  const now = new Date();

  return (
    <main className="relative flex min-h-screen flex-col items-center p-4 sm:p-12 md:p-24">
      <div className="z-10 w-full max-w-5xl items-center justify-between font-mono text-sm lg:flex mb-12">
        <div className="flex items-center gap-4">
          <ChronoSyncIcon className="h-12 w-12 text-primary" />
          <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight text-primary">
            ChronoSync
          </h1>
        </div>
        <div className="mt-4 lg:mt-0">
          <TimezoneSelector currentTzs={uniqueTimezones} />
        </div>
      </div>

      {uniqueTimezones.length > 0 ? (
        <div className="w-full max-w-5xl grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {uniqueTimezones.map((tz) => (
            <ClockDisplay
              key={tz}
              timezone={tz}
              initialTime={now.toISOString()}
              currentTzs={uniqueTimezones}
            />
          ))}
        </div>
      ) : (
        <Card className="w-full max-w-md bg-white/5 backdrop-blur-lg border border-white/10 shadow-2xl">
          <CardHeader>
            <CardTitle>No Timezones Selected</CardTitle>
          </CardHeader>
          <CardContent>
            <p>Please add a timezone to get started.</p>
          </CardContent>
        </Card>
      )}

      <Alert variant="default" className="mt-12 max-w-5xl w-full bg-black/10 backdrop-blur-xl border border-white/10 shadow-lg">
        <AlertCircle className="h-4 w-4 text-primary" />
        <AlertTitle className="text-primary/90">Did you know?</AlertTitle>
        <AlertDescription>
          Your initial timezone is automatically detected. Add or remove timezones to customize your dashboard.
        </AlertDescription>
      </Alert>
    </main>
  );
}
