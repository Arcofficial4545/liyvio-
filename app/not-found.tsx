import Link from "next/link";
import { fontVariables } from "./fonts";

// Requests outside any locale (rare: the proxy routes almost everything). Kept minimal and English.
export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontVariables}>
      <body className="grid min-h-dvh place-items-center bg-canvas p-6 text-fg">
        <main className="max-w-md text-center">
          <h1 className="t-h2">This page took a wrong turn.</h1>
          <p className="t-lead mt-4">The address may be mistyped, or the page has moved.</p>
          <Link href="/" className="btn btn-secondary mt-8">
            Go home
          </Link>
        </main>
      </body>
    </html>
  );
}
