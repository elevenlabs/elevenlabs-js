import * as core from '../../core';

export interface VerifyPvcVoiceCaptchaResponseModel {
  /** The status of the verify PVC captcha request. If the request was successful, the status will be 'ok'. Otherwise an error message with status 500 will be returned. */
  status: string;
}
/**
 * zurg schema for the VerifyPvcVoiceCaptchaResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const verifyPvcVoiceCaptchaResponseModel: core.serialization.Schema<
  any,
  VerifyPvcVoiceCaptchaResponseModel
> = core.serialization.object({
  status: core.serialization.string(),
});
export const verifyPvcVoiceCaptchaResponseModelResponse = verifyPvcVoiceCaptchaResponseModel;
export const verifyPvcVoiceCaptchaResponseModelRequest = verifyPvcVoiceCaptchaResponseModel;
