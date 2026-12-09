import { RouterProvider } from "react-router";
import { MotionConfig } from "motion/react";
import { ThemeProvider } from "@/components/ThemeProvider";
import { router } from "./routes";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <RouterProvider router={router} />
      </ThemeProvider>
    </MotionConfig>
  );
}
