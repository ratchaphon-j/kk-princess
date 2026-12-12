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
