import { test, expect } from "@playwright/test";

test("Bing test", async ({ page }) => {
    await page.goto("https://www.bing.com/");
    const title = await page.title();
    console.log(title);
    const currentUrl = page.url();
    console.log(currentUrl);
    await expect(page).toHaveTitle(/Bing/i);
    await expect(page).toHaveURL("https://www.bing.com/");
    const text = await page.getByRole("link", { name: "Images" }).innerText();
    console.log(text);
    const search = page.locator("#sb_form_q");
    console.log(await search.getAttribute("id"));
    console.log(await search.getAttribute("name"));
    console.log(await search.getAttribute("type"));
    console.log(await search.getAttribute("placeholder"));
    console.log(await search.getAttribute("class"));
    await search.fill("playwright");
    await page.keyboard.press("Enter");
    await page.locator("//li[@class='b_algo']//h2/a").first().click();
    await expect(page).toHaveTitle(/Playwright/i);
});