import {test, expect} from '@playwright/test';
import path from "path";

import fIQApi from '../../services/FIQApi.js'
import detectPhotoSchema from '../../data/shemas/detectPhotoSchema.js';
import {validateSchema} from '../../utils/jsonValidator.js';

const validPhotoPath = path.resolve('../TestFaceSDK/data/validPhoto.jpg');
const invalidPhotoPath = path.resolve('../TestFaceSDK/data/invalidPhoto.jpg');

test.describe('Test main functionality Face image quality in Regula Face SDK on UI', () => {

    test('Check valid photo', async () => {
        const response = await fIQApi.detectPhoto({file: validPhotoPath});
        expect(response.status).toBe(200);

        const validate = validateSchema(response.body, detectPhotoSchema);
        expect(validate.result, validate.errors).toBeTruthy();

        const issueList = response.body.results.detections[0].quality.nonCompliant;
        expect(issueList).toHaveLength(0);
    });

    test('Check invalid photo', async () => {
        const response = await fIQApi.detectPhoto({file: invalidPhotoPath});
        expect(response.status).toBe(200);

        const validate = validateSchema(response.body, detectPhotoSchema);
        expect(validate.result, validate.errors).toBeTruthy();

        const issueList = response.body.results.detections[0].quality.nonCompliant;
        expect(issueList).not.toHaveLength(0);
    });
});
