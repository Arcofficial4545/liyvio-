import { handleSubmission } from "@/lib/submit";
import { contactSchema } from "@/lib/schemas";

export async function POST(request: Request) {
  return handleSubmission(request, contactSchema, "contact_requests", (d) => ({
    name: d.name,
    email: d.email,
    organisation: d.organisation,
    website_type: d.websiteType,
    language: d.language,
    message: d.message,
    consent: d.consent,
    locale: d.locale,
  }));
}
