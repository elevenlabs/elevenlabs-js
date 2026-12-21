import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  verifyPvcVoiceCaptchaResponseModelRequest,
  verifyPvcVoiceCaptchaResponseModelResponse,
} from '../../api/types/VerifyPvcVoiceCaptchaResponseModel';

export const VerifyPvcVoiceCaptchaResponseModel: core.serialization.Schema<
  VerifyPvcVoiceCaptchaResponseModel.Raw,
  ElevenLabs.VerifyPvcVoiceCaptchaResponseModel
> = verifyPvcVoiceCaptchaResponseModelResponse;

export declare namespace VerifyPvcVoiceCaptchaResponseModel {
  export interface Raw {
    status: string;
  }
}
