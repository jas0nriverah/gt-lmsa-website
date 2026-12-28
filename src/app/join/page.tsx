import { redirect } from "next/navigation";
import { ENGAGE_URL } from "@/lib/engage";

export default function LegacyPage() {
  redirect(ENGAGE_URL);
}
