import { Page, Locator, expect } from "@playwright/test";

export class SearchPage {
    readonly page: Page;
    readonly searchBox: Locator;
    readonly searchButton: Locator;
    readonly productList: Locator;

    constructor(page: Page) {
        this.page = page;
        this.searchBox = page.locator("input[name='search']");
        this.searchButton = page.locator("button.btn.btn-default.btn-lg");
        this.productList = page.locator(".product-thumb");
    }
}