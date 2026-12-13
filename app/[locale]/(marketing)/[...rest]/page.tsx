import { notFound } from "next/navigation";

// Any unknown path inside a locale renders that locale's 404 (with nav and footer).
export default function CatchAll() {
  notFound();
}
