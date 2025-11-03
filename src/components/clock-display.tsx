
"use client";

import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { timezones } from "@/lib/timezones";
import { updateTimezones } from "@/app/actions";
import { X } from "lucide-react";

type ClockDisplayProps = {
  timezone: string;
  initialTime: string;
  currentTzs: string[];
};

export function ClockDisplay({
  timezone,
  initialTime,
  currentTzs,
}: ClockDisplayProps) {
  const [time, setTime] = useState(() => new Date(initialTime));

  useEffect(() => {
    const timer = setInterval(() => {
      setTime((prevTime) => new Date(prevTime.getTime() + 1000));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const syncWithServer = async () => {
      try {
        const response = await fetch('/api/time');
        if (response.ok) {
          const { time: serverTime } = await response.json();
          setTime(new Date(serverTime));
        }
      } catch (error) {
        console.error("Failed to sync with server:", error);
      }
    };

    const syncInterval = setInterval(syncWithServer, 60000); // 1 minute

    return () => clearInterval(syncInterval);
  }, []);

  const timezoneInfo = timezones.find((tz) => tz.value === timezone);
  const label = timezoneInfo?.label || timezone;
  const [city, region] = label.split('(');


  const formattedTime = time.toLocaleTimeString("en-US", {
    timeZone: timezone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });

  const formattedDate = time.toLocaleDateString("en-US", {
    timeZone: timezone,
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const timeDiff = timezoneInfo?.offset;

  return (
    <Card className="w-full transition-all duration-300 ease-in-out hover:shadow-2xl hover:shadow-primary/10 bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl">
      <CardHeader className="flex flex-row items-start justify-between pb-2">
        <div className="max-w-[80%]">
          <CardTitle className="text-xl font-bold text-slate-200">{city.trim()}</CardTitle>
          <CardDescription className="text-slate-400">{region ? region.replace(')','') : ''} {timeDiff ? `(UTC ${timeDiff})` : timezone}</CardDescription>
        </div>
        <form action={updateTimezones.bind(null, currentTzs)}>
          <input type="hidden" name="timezone" value={timezone} />
          <input type="hidden" name="intent" value="remove" />
          <Button
            variant="ghost"
            size="icon"
            type="submit"
            aria-label={`Remove ${label} timezone`}
            className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-full"
          >
            <X className="h-4 w-4" />
          </Button>
        </form>
      </CardHeader>
      <CardContent>
        <p className="text-5xl lg:text-6xl font-black font-headline tracking-tighter text-primary">
          {formattedTime}
        </p>
        <p className="text-sm text-muted-foreground">{formattedDate}</p>
      </CardContent>
    </Card>
  );
}
