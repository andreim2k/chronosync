
"use client";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { timezones as timezoneList } from "@/lib/timezones";
import { useState, useTransition } from "react";
import { PlusCircle } from "lucide-react";

type TimezoneSelectorProps = {
  currentTzs: string[];
  onAddTimezone: (timezone: string) => void;
};

export function TimezoneSelector({ currentTzs, onAddTimezone }: TimezoneSelectorProps) {
  const [selectedTz, setSelectedTz] = useState("");
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    startTransition(() => {
      onAddTimezone(selectedTz);
    });
    setSelectedTz("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 items-center">
      <Select
        name="timezone"
        required
        onValueChange={setSelectedTz}
        value={selectedTz}
      >
        <SelectTrigger className="w-auto min-w-[200px] md:min-w-[280px] rounded-full bg-white/5 backdrop-blur-lg border border-white/10 shadow-md">
          <SelectValue placeholder="Select a timezone" />
        </SelectTrigger>
        <SelectContent className="bg-black/50 backdrop-blur-xl border-white/10">
          {timezoneList.map((tz) => (
            <SelectItem
              key={tz.value}
              value={tz.value}
              disabled={currentTzs.includes(tz.value)}
            >
              {tz.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Button type="submit" disabled={isPending || !selectedTz || currentTzs.includes(selectedTz)} className="bg-primary/90 text-primary-foreground hover:bg-primary/100 rounded-full">
        <PlusCircle className="mr-2 h-4 w-4" /> Add Timezone
      </Button>
    </form>
  );
}
