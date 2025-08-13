import fs from 'fs'

import sendRequest from '../utils/sendRequest.js';
import {endpoints} from '../config/url.js';

class FIQApi {
    async detectPhoto({scenario, file}) {
        const options = {
            method: 'post',
            endpoint: endpoints.detectPhoto,
            body: this.createBode({scenario, file})
        }
        return sendRequest(options);
    }

    transformPhotoToBase64(filePath) {
        const jpegBuffer = fs.readFileSync(filePath);
        return jpegBuffer.toString('base64');
    }

    createBode({scenario = 'QualityICAO', file}) {
        const object = {
            processParam: {
                onlyCentralFace: true,
                scenario: scenario,
                outputImageParams: {
                    "crop": {
                        "type": 0,
                        "size": [
                            480,
                            640
                        ]
                    }
                }
            },
            image: this.transformPhotoToBase64(file),
        }
        return JSON.stringify(object);
    }
}

const fIQApi = new FIQApi();
export default fIQApi;
