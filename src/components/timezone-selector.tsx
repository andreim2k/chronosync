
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
import { updateTimezones } from "@/app/actions";
import { useState } from "react";
import { PlusCircle } from "lucide-react";
import { useFormStatus } from "react-dom";

function SubmitButton({ disabled }: { disabled: boolean }) {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" disabled={pending || disabled} className="bg-primary/90 text-primary-foreground hover:bg-primary/100 rounded-full">
          <PlusCircle className="mr-2 h-4 w-4" /> Add Timezone
        </Button>
    )
}

export function TimezoneSelector({ currentTzs }: { currentTzs: string[] }) {
  const [selectedTz, setSelectedTz] = useState("");

  const formAction = updateTimezones.bind(null, currentTzs);

  return (
    <form action={formAction} className="flex gap-2 items-center">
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
      <input type="hidden" name="intent" value="add" />
      <SubmitButton disabled={!selectedTz} />
    </form>
  );
}
