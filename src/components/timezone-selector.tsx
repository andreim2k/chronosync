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

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" disabled={pending}>
          <PlusCircle className="mr-2 h-4 w-4" /> Add Timezone
        </Button>
    )
}

export function TimezoneSelector({ currentTzs }: { currentTzs: string[] }) {
  const [selectedTz, setSelectedTz] = useState("");

  const availableTimezones = timezoneList.filter(
    (tz) => !currentTzs.includes(tz.value)
  );

  const formAction = updateTimezones.bind(null, currentTzs);

  return (
    <form action={formAction} className="flex gap-2 items-center">
      <Select
        name="timezone"
        required
        onValueChange={setSelectedTz}
        value={selectedTz}
      >
        <SelectTrigger className="w-auto min-w-[200px] md:min-w-[280px]">
          <SelectValue placeholder="Select a timezone" />
        </SelectTrigger>
        <SelectContent>
          {availableTimezones.length > 0 ? (
            availableTimezones.map((tz) => (
              <SelectItem key={tz.value} value={tz.value}>
                {tz.label}
              </SelectItem>
            ))
          ) : (
            <div className="p-4 text-sm text-muted-foreground">All timezones added.</div>
          )
          }
        </SelectContent>
      </Select>
      <input type="hidden" name="intent" value="add" />
      <SubmitButton />
    </form>
  );
}
