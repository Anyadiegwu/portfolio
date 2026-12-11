import { existsSync } from "node:fs";
import { join } from "node:path";

import { expect, test, type Locator } from "@playwright/test";

import { projects } from "../../app/portfolio-data";

const projectFixtures = [
  {
    title: "Zentixo",
    sourceUrl: "https://github.com/Anyadiegwu/zentixo",
  },
  {
    title: "SwiftIT",
    sourceUrl: "https://github.com/Anyadiegwu/SwiftIT",
  },
  {
    title: "Spotify Clone",
    sourceUrl: "https://github.com/Anyadiegwu/a-spotify-clone",
  },
];

async function expectSafeExternalLink(link: Locator, expectedHref: string) {
  await expect(link).toHaveAttribute("href", expectedHref);
  await expect(link).toHaveAttribute("target", "_blank");
  await expect(link).toHaveAttribute("rel", /\bnoopener\b/);
  await expect(link).toHaveAttribute("rel", /\bnoreferrer\b/);
}

async function expectImageLoaded(image: Locator) {
  await image.scrollIntoViewIfNeeded();
  await expect(image).toBeVisible();
  await expect
    .poll(() =>
      image.evaluate((element) => {
        const renderedImage = element as HTMLImageElement;
        return renderedImage.complete && renderedImage.naturalWidth > 0;
      }),
    )
    .toBe(true);
}

test.describe("portfolio shell and theme", () => {
  test.use({ colorScheme: "dark" });

  test("defaults to light mode even when the operating system prefers dark", async ({
    page,
  }) => {
    await page.goto("/");

    await expect(page).toHaveTitle("Victor Anyadiegwu | Full-Stack & AI Engineer");
    await expect(page.locator("html")).not.toHaveClass(/\bdark\b/);
    await expect(page.locator("html")).toHaveCSS("color-scheme", "light");
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: /Victor\s+Anyadiegwu\./,
      }),
    ).toBeVisible();
    await expect(
      page.getByRole("navigation", { name: "Primary navigation" }),
    ).toBeVisible();
  });

  test("persists an explicit dark-mode choice after reload", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Toggle color theme" }).click();

    await expect(page.locator("html")).toHaveClass(/\bdark\b/);
    await expect(page.locator("html")).toHaveCSS("color-scheme", "dark");
    await expect
      .poll(() => page.evaluate(() => window.localStorage.getItem("theme")))
      .toBe("dark");

    await page.reload();
    await expect(page.locator("html")).toHaveClass(/\bdark\b/);
    await expect(page.locator("html")).toHaveCSS("color-scheme", "dark");
  });
});

test("renders every project image and preserves safe external links", async ({
  page,
}) => {
  await page.goto("/");
  const portfolioSection = page.locator("#portfolio");
  await portfolioSection.scrollIntoViewIfNeeded();

  const cards = portfolioSection.getByRole("article");
  await expect(cards.getByRole("heading", { level: 3 })).toHaveText(
    projectFixtures.map((project) => project.title),
  );

  for (const [index, fixture] of projectFixtures.entries()) {
    const project = projects[index];
    const card = cards.nth(index);
    const demoLink = card.getByRole("link", { name: "Live demo" });

    if (existsSync(join(process.cwd(), "public", project.image.src))) {
      await expectImageLoaded(card.getByRole("img", { name: project.image.alt }));
    } else {
      await expect(card.getByRole("img")).toHaveCount(0);
    }

    if (project.liveUrl) {
      await expectSafeExternalLink(demoLink, project.liveUrl);
    } else {
      await expect(demoLink).toHaveCount(0);
    }

    await expectSafeExternalLink(
      card.getByRole("link", { name: "Source" }),
      fixture.sourceUrl,
    );
  }
});

test("opens the selected project case studies and returns to the portfolio", async ({ page }) => {
  await page.goto("/");

  for (const project of projects) {
    const section = page.locator("#portfolio");
    await section.getByRole("link", { name: project.title, exact: true }).click();

    await expect(page).toHaveURL(`/projects/${project.slug}`);
    await expect(page.getByRole("heading", { level: 1, name: project.title })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Why I built it" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Source" })).toHaveAttribute(
      "href",
      project.repositoryUrl,
    );

    if (project.requirements) {
      await page.getByRole("link", { name: "View requirements" }).click();
      await expect(page).toHaveURL(`/projects/${project.slug}#requirements`);
      await expect(page.getByRole("heading", { name: "Product requirements" })).toBeInViewport();
    }

    await page.getByRole("link", { name: "Back to selected projects" }).click();
    await expect(page).toHaveURL("/#portfolio");
  }
});

test("serves the résumé, metadata, favicon, contact, and social links", async ({
  page,
  request,
}) => {
  await page.goto("/");

  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    "content",
    "Portfolio of Victor Anyadiegwu, a Full-Stack and AI Engineer building intelligent applications, resilient web systems, and connected IoT experiences.",
  );

  const iconHref = await page.locator('link[rel~="icon"]').getAttribute("href");
  expect(iconHref).toMatch(/^\/favicon\.ico/);
  const iconResponse = await request.get(iconHref!);
  expect(iconResponse.ok()).toBe(true);
  expect(iconResponse.headers()["content-type"]).toContain("image/x-icon");
  expect((await iconResponse.body()).byteLength).toBeGreaterThan(0);

  const resumeLink = page.getByRole("link", { name: "View résumé" });
  await expect(resumeLink).toHaveAttribute(
    "href",
    "/documents/Victor_Anyadiegwu_Resume.pdf",
  );
  await expect(resumeLink).toHaveAttribute("target", "_blank");
  await expect(resumeLink).toHaveAttribute("rel", /\bnoopener\b/);
  await expect(resumeLink).toHaveAttribute("rel", /\bnoreferrer\b/);

  const resumeResponse = await request.get(
    "/documents/Victor_Anyadiegwu_Resume.pdf",
  );
  expect(resumeResponse.ok()).toBe(true);
  expect(resumeResponse.headers()["content-type"]).toContain("application/pdf");
  expect((await resumeResponse.body()).subarray(0, 5).toString()).toBe("%PDF-");

  const contact = page.locator("#contact");
  await expect(contact.getByRole("link", { name: "Send an email" })).toHaveAttribute(
    "href",
    "mailto:victoranyadiegwu610@gmail.com",
  );
  await expect(contact.getByRole("link", { name: "Call Victor" })).toHaveAttribute(
    "href",
    "tel:+2348102680872",
  );

  const socialLinks = [
    ["LinkedIn", "https://www.linkedin.com/in/victor-anyadiegwu-8286a9238"],
    ["GitHub", "https://github.com/Anyadiegwu"],
    ["X (Twitter)", "https://x.com/iam_veek_thor"],
    ["Instagram", "https://www.instagram.com/veek__thor"],
  ] as const;

  for (const [name, href] of socialLinks) {
    await expectSafeExternalLink(
      contact.getByRole("link", { name, exact: true }),
      href,
    );
  }
});
