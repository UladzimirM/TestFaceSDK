import BaseTab from './baseTab.js';

export default class faceImageQualityTab extends BaseTab {
    uploadPhotoButton = this.element.locator('[data-test="button-upload-file"]');
    uploadPhotoInput = this.element.locator('[class^="UploadFile_wrapper"] input');
    verificationStatus = this.element.locator('[class^="Intro_status-text"]');
}
