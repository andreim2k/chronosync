
"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { timezones } from "@/lib/timezones";

const TimezoneSchema = z
  .string()
  .refine((val) => timezones.map((t) => t.value).includes(val), {
    message: "Invalid timezone",
  });

export async function updateTimezones(
  currentTzs: string[],
  formData: FormData
) {
  const newTz = formData.get("timezone") as string;
  const intent = formData.get("intent") as string;

  let newTimezones: string[] = [...currentTzs];

  if (intent === "add") {
    const validatedTimezone = TimezoneSchema.safeParse(newTz);
    if (
      validatedTimezone.success &&
      !newTimezones.includes(validatedTimezone.data)
    ) {
      newTimezones.push(validatedTimezone.data);
    }
  } else if (intent === "remove") {
    newTimezones = newTimezones.filter((tz) => tz !== newTz);
  }

  const params = new URLSearchParams();
  newTimezones.forEach((tz) => params.append("tz", tz));

  if (newTimezones.length === 0) {
    redirect("/");
  } else {
    redirect(`/?${params.toString()}`);
  }
}
