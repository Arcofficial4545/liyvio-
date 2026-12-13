import { handleSubmission } from "@/lib/submit";
import { waitlistSchema } from "@/lib/schemas";

export async function POST(request: Request) {
  return handleSubmission(request, waitlistSchema, "waitlist", (d) => ({ email: d.email, source: d.source, locale: d.locale }));
}
