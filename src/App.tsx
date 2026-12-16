import { useLayoutEffect } from "react";
import { Outlet, useLocation, useNavigationType } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import { Toaster } from "@/components/ui/toaster";

// Vercel Web Analytics and Speed Insights only exist once they are switched on in the
// Vercel dashboard; until then their scripts 404. Set VITE_ANALYTICS=on when you do.
const analyticsOn = import.meta.env.VITE_ANALYTICS === "on";

/**
 * A link to another page opens it at the top. Back, forward and reload are left to the
 * browser, which remembers where you were. (React Router's own <ScrollRestoration> takes
 * over those too, and then fights plain #links such as "Send dato" on /booking.)
 */
function useStartAtTop() {
  const { key, hash } = useLocation();
  const how = useNavigationType();
  useLayoutEffect(() => {
    if (how !== "POP" && !hash) window.scrollTo({ top: 0, behavior: "instant" });
  }, [key, hash, how]);
}

export default function App() {
  useStartAtTop();
  return (
    <div className="min-h-dvh flex flex-col bg-[var(--color-bg)] text-[var(--color-text)]">
      {/* First stop for keyboard and screen-reader users: past the navigation */}
      <a
        href="#innhold"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:bg-[var(--color-cta)] focus:px-4 focus:py-3 focus:font-semibold focus:text-white"
      >
        Hopp til innhold
      </a>
      <NavBar />
      <main id="innhold" tabIndex={-1} className="flex-1 focus:outline-none">
        <Outlet />
      </main>
      <Footer />
      <Toaster />
      {/* Cookieless visitor counts and real-visitor load times */}
      {analyticsOn && <Analytics />}
      {analyticsOn && <SpeedInsights />}
    </div>
  );
}
