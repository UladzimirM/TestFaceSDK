import {url} from '../config/url.js';

export default class BasePage {

    constructor(page) {
        this.page = page;
    }

    async goto(targetUrl = url.baseUrl) {
        await this.page.goto(targetUrl);
        await this.page.waitForLoadState('load');
    }
}
