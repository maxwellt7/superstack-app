import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default function Page() {
  // Redirect to stacks instead of showing demo apps
  redirect("/stacks");
}
