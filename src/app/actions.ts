
"use server";

import { redirect } from "next/navigation";

export async function updateTimezones(
  currentTzs: string[],
  formData: FormData
) {
  // This server action is no longer the primary method for UI updates,
  // but can be kept for non-JS scenarios or adapted.
  // For now, client-side logic in ClockPage.tsx handles UI changes.
  const newTz = formData.get("timezone") as string;
  const intent = formData.get("intent") as string;

  let newTimezones: string[] = [...currentTzs];

  if (intent === "add" && newTz && !newTimezones.includes(newTz)) {
    newTimezones.push(newTz);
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
