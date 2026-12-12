import {test,expect} from "@playwright/test";
test("V3.2 visual gallery shows sixteen paired dress and coloring designs",async({page},testInfo)=>{
 await page.goto("./visual-qa.html");
 await expect(page.locator("body")).toHaveAttribute("data-ready","true");
 await expect(page.locator(".theme")).toHaveCount(16);
 await expect(page.locator(".theme .pair > svg")).toHaveCount(32);
 for(const svg of await page.locator(".theme .pair > svg").all()){
  await expect(svg).toBeVisible();
  expect(["0 0 420 640","0 0 640 500"]).toContain(await svg.getAttribute("viewBox"));
 }
 await page.screenshot({path:testInfo.outputPath("wardrobe-16-themes.png"),fullPage:true});
});

test("V3.4 native line art and isolated live wardrobe clips",async({page},info)=>{await page.goto("./visual-qa.html");await expect(page.locator('[data-art="original-vector"]')).toHaveCount(16);expect(await page.locator('[data-art="original-vector"] image').count()).toBe(0);const ids=await page.locator('clipPath[id]').evaluateAll(xs=>xs.map(x=>x.id));expect(new Set(ids).size).toBe(ids.length);for(const theme of await page.locator(".theme").all()){const n=await theme.getAttribute("data-theme");await theme.screenshot({path:info.outputPath("theme-"+n+".png")});}});
