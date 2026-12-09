import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ProjectImage } from "./ProjectImage";
import { PROJECTS } from "../data/portfolio";

const projectImagePaths = PROJECTS.flatMap((project) => [
  project.image,
  ...(project.screenshots ?? []).map((screenshot) => screenshot.src),
]).filter((src): src is string => src !== null);

describe("project screenshots", () => {
  it("references existing public project assets", () => {
    expect(projectImagePaths.length).toBeGreaterThan(0);

    for (const src of projectImagePaths) {
      expect(src).toMatch(/^\/assets\/projects\//);
      expect(existsSync(resolve(process.cwd(), "public", src.slice(1)))).toBe(
        true,
      );
    }
  });

  it("renders a useful alt description for an available image", () => {
    const markup = renderToStaticMarkup(
      createElement(ProjectImage, {
        src: "/assets/projects/example/home.jpg",
        alt: "Example project homepage",
      }),
    );

    expect(markup).toContain('src="/assets/projects/example/home.jpg"');
    expect(markup).toContain('alt="Example project homepage"');
  });

  it("renders the neutral placeholder when no image is available", () => {
    const markup = renderToStaticMarkup(
      createElement(ProjectImage, {
        src: null,
        alt: "Project preview unavailable",
      }),
    );

    expect(markup).not.toContain("<img");
    expect(markup).toContain('aria-hidden="true"');
  });
});
