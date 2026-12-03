import {
  createBrowserRouter,
  Link,
  Outlet,
  ScrollRestoration,
} from "react-router";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HomePage } from "@/pages/HomePage";
import { WorkPage } from "@/pages/WorkPage";
import { CaseStudyPage } from "@/pages/CaseStudyPage";
import { ResearchPage } from "@/pages/ResearchPage";
import { AboutPage } from "@/pages/AboutPage";
import { AwardsPage } from "@/pages/AwardsPage";
import { ContactPage } from "@/pages/ContactPage";

function RootLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-[#09090B] text-[#FAFAFA]">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </div>
  );
}

function NotFoundPage() {
  return (
    <div className="flex min-h-[75vh] flex-col items-center justify-center bg-[#09090B] px-6 text-center">
      <span className="mb-4 rounded-full border border-[#27272A] bg-[#111113] px-3.5 py-1 font-mono text-[11px] text-[#A1A1AA]">
        404 · Not Found
      </span>
      <h1 className="font-heading text-4xl font-bold text-[#FAFAFA]">
        Page not found.
      </h1>
      <Link
        to="/"
        className="mt-7 inline-flex h-11 items-center gap-2 rounded-full bg-[#FAFAFA] px-6 text-sm font-semibold text-[#09090B] hover:bg-zinc-200"
      >
        <ArrowLeft size={15} />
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
