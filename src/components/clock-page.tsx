
"use client";

import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { DraggableClockDisplay } from "@/components/draggable-clock-display";
import { TimezoneSelector } from "@/components/timezone-selector";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { TimezoneDetector } from "@/components/timezone-detector";
import { ChronoSyncIcon } from "@/components/chronosync-icon";
import { useState, useEffect, useCallback } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { timezones as timezoneList } from "@/lib/timezones";


export function ClockPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const getTzFromParams = useCallback(() => {
    const tzParams = searchParams.getAll("tz");
    // Ensure local timezone is always present if no params exist
    if (tzParams.length === 0) {
      const localTz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (localTz && timezoneList.some(tz => tz.value === localTz)) {
        return [localTz];
      }
      return ["UTC"]; // Fallback
    }
    return [...new Set(tzParams)];
  }, [searchParams]);

  const [timezones, setTimezones] = useState(getTzFromParams());
  
  useEffect(() => {
    // Only update state from URL on initial load or if it becomes empty
    const tzFromParams = getTzFromParams();
    if (timezones.length === 0 && tzFromParams.length > 0) {
      setTimezones(tzFromParams);
    }
  }, [getTzFromParams, timezones.length]);

  const updateUrl = (newTimezones: string[]) => {
    const params = new URLSearchParams();
    newTimezones.forEach((tz) => params.append("tz", tz));
    router.replace(`/?${params.toString()}`, { scroll: false });
  };
  
  const handleAddTimezone = (timezone: string) => {
    if (timezone && !timezones.includes(timezone)) {
      const newTimezones = [...timezones, timezone];
      setTimezones(newTimezones);
      updateUrl(newTimezones);
    }
  };

  const handleRemoveTimezone = (timezone: string) => {
    const newTimezones = timezones.filter((tz) => tz !== timezone);
    setTimezones(newTimezones);
    updateUrl(newTimezones);
  };

  if (timezones.length === 0) {
    return <TimezoneDetector />;
  }

  const moveCard = (dragIndex: number, hoverIndex: number) => {
    const newTimezones = [...timezones];
    const [draggedItem] = newTimezones.splice(dragIndex, 1);
    newTimezones.splice(hoverIndex, 0, draggedItem);
    setTimezones(newTimezones);
    updateUrl(newTimezones);
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <main className="relative flex min-h-screen flex-col items-center p-4 sm:p-12 md:p-24">
        <div className="z-10 w-full max-w-5xl items-center justify-between font-mono text-sm lg:flex mb-12">
          <div className="flex items-center gap-4">
            <ChronoSyncIcon className="h-12 w-12 text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight text-primary">
              ChronoSync
            </h1>
          </div>
          <div className="mt-4 lg:mt-0">
            <TimezoneSelector currentTzs={timezones} onAddTimezone={handleAddTimezone} />
          </div>
        </div>

        {timezones.length > 0 ? (
          <div className="w-full max-w-5xl grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {timezones.map((tz, index) => (
              <DraggableClockDisplay
                key={tz}
                index={index}
                timezone={tz}
                onRemove={handleRemoveTimezone}
                moveCard={moveCard}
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
            Your initial timezone is automatically detected. Add or remove timezones to customize your dashboard. You can also drag and drop cards to reorder them.
          </AlertDescription>
        </Alert>
      </main>
    </DndProvider>
  );
}
