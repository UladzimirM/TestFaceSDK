import BasePage from './basePage.js';
import FaceImageQualityTab from "./tabs/faceImageQualityTab.js";

export class HomePage extends BasePage {
    faceImageQualityTabButton = this.page.getByText('Face image quality');
    faceImageQualityTabSpace = this.page.locator('[class^="ImageQuality_background"]');
    faceImageQualityTab = new FaceImageQualityTab(this.faceImageQualityTabSpace);

    async waitForLoadingIsOver() {
       const loadingIndicator = '[data-active-tab="loading"]';
        await this.page.waitForSelector(loadingIndicator, {state: "hidden"});
    }
}
