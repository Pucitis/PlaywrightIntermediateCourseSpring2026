import { expect, Locator, Page } from "@playwright/test";
import { BasePage } from "../BasePage";

export class IFramePage extends BasePage {
    private editorBody: Locator;

    constructor(page: Page) {
        super(page);
        this.editorBody = this.page.frameLocator('#mce_0_ifr').locator('body');
    }

    async goto() {
        await this.page.goto('/iframe');
    }

    async typeTextInEditor(text: string) {
        const frame = this.page.frames().find(f => f.parentFrame() !== null);
        if (!frame) throw new Error('Editor frame not found');
        await frame.evaluate((content) => { document.body.textContent = content; }, text);
    }

    async assertEditorContainsText(text: string) {
        await expect(this.editorBody).toContainText(text);
    }
}
