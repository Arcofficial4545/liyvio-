import { handleSubmission } from "@/lib/submit";
import { studySchema } from "@/lib/schemas";

export async function POST(request: Request) {
  return handleSubmission(request, studySchema, "study_participants", (d) => ({
    name: d.name,
    email: d.email,
    background: d.background,
    language: d.language,
    consent: d.consent,
    locale: d.locale,
  }));
}
