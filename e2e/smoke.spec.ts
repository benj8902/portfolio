import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { frontdeskAI, site } from "../src/lib/content";

test("home page loads with the hero content", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Ben Jacobs/);
  await expect(page.getByRole("heading", { name: "Ben Jacobs", level: 1 })).toBeVisible();
  await expect(page.getByText(site.tagline)).toBeVisible();
});

test("FrontDesk demo and resume links point to the right places", async ({ page }) => {
  await page.goto("/");

  const demoLink = page.getByRole("link", { name: "See FrontDesk AI" });
  await expect(demoLink).toHaveAttribute("href", "#frontdesk-ai");

  const demoCta = page.getByRole("link", { name: "Live demo" }).first();
  await expect(demoCta).toHaveAttribute("href", frontdeskAI.demoHref);
  await expect(demoCta).toHaveAttribute("target", "_blank");

  const resumeLinks = page.getByRole("link", { name: /Resume/ });
  await expect(resumeLinks.first()).toHaveAttribute("href", site.resumeHref);
});

test("reduced-motion shows the static fallback instead of the 3D canvas", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  await expect(page.locator("canvas")).toHaveCount(0);
  await expect(page.locator("svg[aria-hidden='true']").first()).toBeVisible();
});

test("works at an iPhone viewport", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  await expect(page.getByRole("heading", { name: "Ben Jacobs", level: 1 })).toBeVisible();
  await expect(page.locator("header").getByRole("link", { name: "Resume" })).toBeHidden();
  await expect(page.getByRole("link", { name: "See FrontDesk AI" })).toBeVisible();
});

test("has no automatically detectable accessibility violations", async ({ page }) => {
  await page.goto("/");
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});
