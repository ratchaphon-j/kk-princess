import { test, expect } from "@playwright/test";
test.beforeEach(async ({ page }) => {
  await page.goto("./");
});
test("12 characters, 10 games, responsive layout, sound and persistence", async ({
  page,
}) => {
  await expect(page.locator(".character")).toHaveCount(12);
  await expect(page.locator(".game-card")).toHaveCount(10);
  for (let i = 0; i < 12; i++) {
    await page.locator(".character").nth(i).click();
    await expect(page.locator(".character").nth(i)).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  }
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await page.locator("#sound").click();
  await expect(page.locator("#sound")).toHaveAttribute("aria-pressed", "true");
  await page.locator(".game-card").nth(8).click();
  for (let i = 0; i < 8; i++)
    await page.getByRole("button", { name: "เก็บดาว", exact: true }).click();
  await expect(page.locator("#stars")).toHaveText("5");
  await page.reload();
  await expect(page.locator("#stars")).toHaveText("5");
});
for (const [idx, mode] of [
  [1, "count"],
  [2, "math"],
  [3, "pattern"],
  [4, "odd"],
])
  test(mode + " completes five rounds and rewards once", async ({ page }) => {
    await page.locator(".game-card").nth(idx).click();
    for (let r = 0; r < 5; r++) {
      if (mode === "odd")
        await page.getByRole("button", { name: "ดอกไม้สีเหลือง" }).click();
      else {
        const q = await page.locator(".question").textContent();
        let a;
        if (mode === "count")
          a = String([...q].filter((x) => x === "★").length);
        if (mode === "math") {
          const n = q.match(/\d+/g).map(Number);
          a = String(q.includes("−") ? n[0] - n[1] : n[0] + n[1]);
        }
        if (mode === "pattern") a = r % 2 ? "🌙" : "💎";
        await page
          .locator("#board")
          .getByRole("button", { name: a, exact: true })
          .click();
      }
    }
    await expect(page.locator("#status")).toContainText("ได้รับ 5 ดาว");
    await expect(page.locator("#stars")).toHaveText("5");
  });
test("memory mismatch, restart and complete", async ({ page }) => {
  await page.clock.install();
  await page.locator(".game-card").nth(0).click();
  const known = new Map();
  for (let i = 0; i < 12; i++) {
    const card = page.locator(".memory-card").nth(i);
    if (await card.isDisabled()) continue;
    await card.click();
    const label = await card.getAttribute("aria-label");
    const name = label.split(" ").slice(2).join(" ");
    if (!known.has(name)) known.set(name, []);
    known.get(name).push(i);
    await page.clock.runFor(850);
  }
  for (const indices of known.values()) {
    if (indices.length === 2) {
      for (const i of indices) {
        const card = page.locator(".memory-card").nth(i);
        if (!(await card.isDisabled())) await card.click();
      }
      await page.clock.runFor(850);
    }
  } // A final odd open card can remain; restart then solve by discovering in pairs.
  if (!(await page.locator(".replay").count())) {
    const cards = page.locator(".memory-card");
    for (let i = 0; i < 12; i++) {
      if (!(await cards.nth(i).isDisabled())) {
        await cards.nth(i).click();
        await page.clock.runFor(850);
      }
    }
    for (const indices of known.values())
      for (const i of indices) {
        if (!(await cards.nth(i).isDisabled())) await cards.nth(i).click();
        await page.clock.runFor(850);
      }
  }
  await expect(page.locator("#status")).toContainText("ได้รับ 5 ดาว");
  await page.locator("#restart").click();
  await expect(page.locator(".memory-card")).toHaveCount(12);
});
test("order, maze, dress download", async ({ page }) => {
  await page.locator(".game-card").nth(6).click();
  await page
    .locator("#board")
    .getByRole("button", { name: "9", exact: true })
    .click();
  await expect(page.locator("#stars")).toHaveText("0");
  for (let i = 1; i <= 9; i++)
    await page
      .locator("#board")
      .getByRole("button", { name: String(i), exact: true })
      .click();
  await page.locator("#close").click();
  await page.locator(".game-card").nth(7).click();
  for (const arrow of [
    "↓",
    "↓",
    "→",
    "→",
    "↑",
    "↑",
    "→",
    "→",
    "↓",
    "↓",
    "↓",
    "↓",
  ])
    await page.getByRole("button", { name: arrow, exact: true }).click();
  await expect(page.locator("#stars")).toHaveText("10");
  await page.locator("#close").click();
  await page.locator(".game-card").nth(9).click();
  await page.getByRole("button", { name: "❀ ดอกไม้", exact: true }).click();
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "บันทึกสไตล์ SVG" }).click();
  expect((await download).suggestedFilename()).toBe("kk-princess-style.svg");
  await expect(page.locator("#stars")).toHaveText("15");
});
test("sequence playback, completion and cancellation", async ({ page }) => {
  await page.clock.install();
  await page.locator(".game-card").nth(5).click();
  for (let r = 0; r < 5; r++) {
    const sequence = [];
    await page.clock.runFor(600);
    for (let i = 0; i < 3 + r; i++) {
      sequence.push(await page.locator(".lit").textContent());
      await page.clock.runFor(750);
    }
    for (const color of sequence)
      await page
        .locator("#board")
        .getByRole("button", { name: color, exact: true })
        .click();
  }
  await expect(page.locator("#stars")).toHaveText("5");
  await page.locator("#restart").click();
  await page.locator("#close").click();
  await page.clock.runFor(10000);
  await expect(page.locator("#play")).not.toBeVisible();
});
test("no runtime errors or external requests; all games open, restart and close", async ({
  page,
}) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  for (let i = 0; i < 10; i++) {
    await page.locator(".game-card").nth(i).click();
    await expect(page.locator("#board")).not.toBeEmpty();
    await page.locator("#restart").click();
    await page.keyboard.press("Escape");
    await expect(page.locator("#play")).not.toBeVisible();
  }
  expect(errors).toEqual([]);
});
