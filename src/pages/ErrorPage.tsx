import { useEffect, useState } from "react";
import { useRouteError } from "react-router-dom";
import { BAND } from "@/lib/band";
import { LoadingSpinner } from "@/components/LoadingSpinner";

const KEY = "vaagal-reloaded-at";
/** A second error this soon after a reload means that reloading doesn't help */
const ONCE_PER_MS = 60_000;

/** True when the page may reload itself. Without session storage it can't count, so it never does. */
function mayReload(): boolean {
  try {
    return Date.now() - Number(sessionStorage.getItem(KEY) ?? 0) > ONCE_PER_MS;
  } catch {
    return false;
  }
}

/**
 * Shown instead of React Router's «Unexpected Application Error!» when a page crashes. The
 * page reloads itself once, which is what helps when a file is missing after a new release
 * or the code was started twice. Does it crash again right away, the visitor gets a button
 * and the band's e-mail.
 */
export default function ErrorPage() {
  const error = useRouteError();
  const [reloading] = useState(mayReload);

  useEffect(() => {
    console.error("The page crashed:", error);
    if (!reloading) return;
    try {
      sessionStorage.setItem(KEY, String(Date.now()));
    } catch {
      return;
    }
    window.location.reload();
  }, [error, reloading]);

  if (reloading) return <LoadingSpinner size="lg" className="min-h-dvh" />;

  return (
    <main className="container-page mx-auto flex min-h-dvh max-w-xl flex-col items-center justify-center py-16 text-center text-[var(--color-text)]">
      <h1 className="font-condensed text-4xl font-bold uppercase leading-none">Noe gikk galt</h1>
      <p className="mt-4 text-[var(--color-muted)]">
        Prøv å laste siden på nytt. Hjelper det ikke, send oss en e-post på{" "}
        <a href={`mailto:${BAND.email}`} className="font-semibold text-[var(--color-accent-hover)] underline">
          {BAND.email}
        </a>
        .
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <button type="button" onClick={() => window.location.reload()} className="btn">
          Last siden på nytt
        </button>
        <a href="/" className="btn-outline">
          Til forsiden
        </a>
      </div>
    </main>
  );
}
