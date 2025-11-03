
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
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

type ClockDisplayProps = {
  timezone: string;
  onRemove: (timezone: string) => void;
};

export function ClockDisplay({
  timezone,
  onRemove,
}: ClockDisplayProps) {
  const [time, setTime] = useState<Date | null>(null);
  const [isLocalTimezone, setIsLocalTimezone] = useState(false);

  useEffect(() => {
    const syncWithServer = async () => {
      try {
        const response = await fetch('/api/time');
        if (response.ok) {
          const { time: serverTime } = await response.json();
          setTime(new Date(serverTime));
        } else {
          // If fetching fails, set a client-side time to keep ticking.
          if (!time) setTime(new Date());
        }
      } catch (error) {
        console.error("Failed to sync with server:", error);
        // If fetching fails, set a client-side time to keep ticking.
        if (!time) setTime(new Date());
      }
    };

    // Initial sync
    syncWithServer();

    // Sync every second from the server
    const timer = setInterval(syncWithServer, 1000);

    return () => {
      clearInterval(timer);
    };
  }, []);
  
  useEffect(() => {
    const localTz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (timezone === localTz) {
      setIsLocalTimezone(true);
    } else {
      setIsLocalTimezone(false);
    }
  }, [timezone]);

  if (!time) {
    return (
        <Card className="w-full transition-all duration-500 ease-in-out hover:shadow-2xl hover:shadow-primary/10 bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl relative overflow-hidden h-[170px]">
            <CardContent className="flex h-full items-center justify-center">
                <div className="text-primary">Loading...</div>
            </CardContent>
        </Card>
    )
  }

  const timezoneInfo = timezones.find((tz) => tz.value === timezone);
  const label = timezoneInfo?.label || timezone;
  const [city, region] = label.split('(');

  const localTimeForCalc = new Date(time.toLocaleString("en-US", { timeZone: timezone }));
  const hour = localTimeForCalc.getHours();
  const minutes = localTimeForCalc.getMinutes();
  
  const totalMinutes = hour * 60 + minutes;
  const dayProgress = totalMinutes / (24 * 60);

  const getDaylightIntensity = () => {
    const intensity = Math.cos((dayProgress - 0.5) * 2 * Math.PI);
    const baseOpacity = (intensity + 1) / 2;
    return Math.pow(baseOpacity, 2);
  };
  
  const daylightIntensity = getDaylightIntensity();
  const isDayTime = hour >= 6 && hour < 18;

  const formattedTime = time.toLocaleTimeString("en-US", {
    timeZone: timezone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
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
    <Card className={cn(
      "w-full transition-all duration-500 ease-in-out hover:shadow-2xl hover:shadow-primary/10 bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl relative overflow-hidden",
      isLocalTimezone && "shadow-2xl shadow-primary/20 ring-2 ring-primary/50"
      )}>
      <div 
          className={cn(
            "absolute inset-0 transition-opacity duration-1000 ease-in-out",
            isDayTime 
              ? "bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-yellow-300/30 via-orange-400/20 to-transparent" 
              : "bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-indigo-500/20 via-purple-800/10 to-transparent"
          )}
          style={{ opacity: isDayTime ? daylightIntensity * 0.9 + 0.1 : (1 - daylightIntensity) * 0.4 + 0.05 }}
        ></div>
        {!isDayTime && (
          <div className="absolute inset-0 stars opacity-40" style={{ opacity: (1 - daylightIntensity) * 0.5 + 0.1 }} />
        )}
      <CardHeader className="pb-2 relative z-10">
        <div className="flex justify-between items-start">
            <div>
              <CardTitle className="text-xl font-bold text-slate-200">{city.trim()}</CardTitle>
              <CardDescription className="text-slate-400">{region ? region.replace(')','') : ''} {timeDiff ? `(UTC ${timeDiff})` : timezone}</CardDescription>
            </div>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center relative z-10">
        <div className="flex items-center gap-2">
          <p className="text-5xl font-black font-headline tracking-tighter text-primary">
            {formattedTime}
          </p>
        </div>
        <p className="text-sm text-muted-foreground">{formattedDate}</p>
      </CardContent>
      {!isLocalTimezone && (
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onRemove(timezone)}
            aria-label={`Remove ${label} timezone`}
            className="absolute top-3 right-3 z-10 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-full"
          >
            <X className="h-4 w-4" />
          </Button>
      )}
    </Card>
  );
}
