import {
  createBrowserRouter,
  Link,
  Outlet,
  ScrollRestoration,
} from "react-router";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LiveBackground } from "@/components/LiveBackground";
import { HomePage } from "@/pages/HomePage";
import { WorkPage } from "@/pages/WorkPage";
import { CaseStudyPage } from "@/pages/CaseStudyPage";
import { ResearchPage } from "@/pages/ResearchPage";
import { AboutPage } from "@/pages/AboutPage";
import { AwardsPage } from "@/pages/AwardsPage";
import { ContactPage } from "@/pages/ContactPage";

function RootLayout() {
  return (
    <div className="relative flex min-h-screen flex-col text-fg">
      <LiveBackground />
      <div className="relative z-10 flex min-h-screen flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-accent-fg"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
          <Outlet />
        </main>
        <Footer />
      </div>
      <ScrollRestoration />
    </div>
  );
}

function NotFoundPage() {
  return (
    <div className="flex min-h-[75vh] flex-col items-center justify-center bg-canvas px-6 text-center">
      <span className="mb-4 rounded-full border border-line bg-surface px-3.5 py-1 font-mono text-[11px] text-accent">
        404 · Not Found
      </span>
      <h1 className="font-heading text-4xl font-bold text-fg">
        Page not found.
      </h1>
      <Link
        to="/"
        className="mt-7 inline-flex h-11 items-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-accent-fg transition-colors hover:bg-accent-strong"
      >
        <ArrowLeft size={15} aria-hidden="true" />
        <span>Return Home</span>
      </Link>
    </div>
  );
}

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: HomePage },
      { path: "work", Component: WorkPage },
      { path: "research", Component: ResearchPage },
      { path: "about", Component: AboutPage },
      { path: "awards", Component: AwardsPage },
      { path: "contact", Component: ContactPage },
      { path: "projects/:slug", Component: CaseStudyPage },
      { path: "*", Component: NotFoundPage },
    ],
  },
]);
