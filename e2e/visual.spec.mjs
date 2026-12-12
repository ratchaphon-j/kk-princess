import { test, expect } from "@playwright/test";
test("visual review and reduced motion", async ({ page }, info) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./");
  await expect(page.locator("#hero-princess")).toHaveCSS(
    "animation-name",
    "none",
  );
  await page.screenshot({
    path: "test-results/" + info.project.name + "-home.png",
    fullPage: true,
  });
  await page.locator(".game-card").first().click();
  await page.screenshot({
    path: "test-results/" + info.project.name + "-game.png",
  });
});
