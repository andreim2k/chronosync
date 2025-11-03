import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { detectUserLocation } from "@/ai/flows/detect-user-location";
import { ClockDisplay } from "@/components/clock-display";
import { TimezoneSelector } from "@/components/timezone-selector";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export const dynamic = "force-dynamic";

export default async function Home({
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
    try {
      const forwardedFor = headers().get("x-forwarded-for");
      const ipAddress = forwardedFor ? forwardedFor.split(",")[0] : "8.8.8.8"; // Default to a public IP for testing

      const location = await detectUserLocation({ ipAddress });

      if (location?.timezone) {
        redirect(`/?tz=${location.timezone}`);
      } else {
        redirect(`/?tz=UTC`);
      }
    } catch (error) {
      console.error("Failed to detect user location:", error);
      redirect(`/?tz=UTC`);
    }
  }

  const uniqueTimezones = [...new Set(timezones)];
  const now = new Date();

  return (
    <main className="flex min-h-screen flex-col items-center p-4 sm:p-12 md:p-24 bg-background text-foreground">
      <div className="z-10 w-full max-w-5xl items-center justify-between font-mono text-sm lg:flex mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight bg-gradient-to-r from-primary to-purple-400 text-transparent bg-clip-text mb-4 lg:mb-0">
          ChronoSync
        </h1>
        <div className="mt-4 lg:mt-0">
          <TimezoneSelector currentTzs={uniqueTimezones} />
        </div>
      </div>

      {uniqueTimezones.length > 0 ? (
        <div className="w-full max-w-5xl grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>No Timezones Selected</CardTitle>
          </CardHeader>
          <CardContent>
            <p>Please add a timezone to get started.</p>
          </CardContent>
        </Card>
      )}

      <Alert variant="default" className="mt-12 max-w-5xl w-full bg-card border-secondary">
        <AlertCircle className="h-4 w-4 text-primary" />
        <AlertTitle className="text-primary">Did you know?</AlertTitle>
        <AlertDescription>
          Your initial timezone is automatically detected using a GenAI flow. You can add more timezones or remove existing ones.
        </AlertDescription>
      </Alert>
    </main>
  );
}
