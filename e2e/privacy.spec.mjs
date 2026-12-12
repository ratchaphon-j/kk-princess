import { test, expect } from "@playwright/test";
test("no external runtime traffic and storage denial is safe", async ({
  page,
}) => {
  const external = [];
  page.on("request", (r) => {
    if (
      new URL(r.url()).origin !==
      new URL(process.env.BASE_URL || "http://127.0.0.1:4173").origin
    )
      external.push(r.url());
  });
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new DOMException("Blocked", "SecurityError");
      },
    });
  });
  await page.goto("./");
  await page.locator('[data-game="catch"]').click();
  for (let i = 0; i < 5; i++)
    await page.getByRole("button", { name: "เก็บดาว", exact: true }).click();
  await expect(page.locator("#stars")).toHaveText("5");
  expect(external).toEqual([]);
});
