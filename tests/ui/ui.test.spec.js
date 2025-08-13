import {test, expect} from '../../fixtures/uiFixture.js';
import path from 'path';

const validPhotoPath = path.resolve('../TestFaceSDK/data/validPhoto.jpg');
const invalidPhotoPath = path.resolve('../TestFaceSDK/data/invalidPhoto.jpg');

test('Test main functionality Face image quality in Regula Face SDK on UI ', async ({homePage}) => {

  await test.step('Go to the app',async () => {
        await homePage.goto();
        await homePage.faceImageQualityTabButton.click();
    })

    await test.step('Check valid photo', async () => {
        await homePage.faceImageQualityTab.uploadPhotoInput.setInputFiles(validPhotoPath);
        await homePage.waitForLoadingIsOver();
        await expect(homePage.faceImageQualityTab.verificationStatus).toHaveText('Compliant');
    });

    await test.step('Check invalid photo', async () => {
        await homePage.faceImageQualityTab.uploadPhotoInput.setInputFiles(invalidPhotoPath);
        await homePage.waitForLoadingIsOver();
        await expect(homePage.faceImageQualityTab.verificationStatus).toHaveText('Non-compliant');
    });
})

