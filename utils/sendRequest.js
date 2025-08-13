import {url} from '../config/url.js'

export default async function sendRequest(options) {
    const {endpoint, ...opts} = options;
    const combineUrl = `${url.baseUrl}${endpoint}`;
    const apiResponse = await fetch(combineUrl, opts);
    return {
        status: apiResponse.status,
        statusText: apiResponse.statusText,
        headers: apiResponse.headers,
        body: await getResponseBody(apiResponse),
    };
}

async function getResponseBody(response) {
    try {
        return await response.clone().json();
    } catch {
        return await response.clone().text();
    }
}

