import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  validateUserVerificationCodeParamsRequest,
  validateUserVerificationCodeParamsResponse,
} from '../../api/types/ValidateUserVerificationCodeParams';
import type { ValidateUserVerificationCodeParamsSmbToolType } from './ValidateUserVerificationCodeParamsSmbToolType';

export const ValidateUserVerificationCodeParams: core.serialization.Schema<
  ValidateUserVerificationCodeParams.Raw,
  ElevenLabs.ValidateUserVerificationCodeParams
> = validateUserVerificationCodeParamsResponse;

export declare namespace ValidateUserVerificationCodeParams {
  export interface Raw {
    smb_tool_type?: ValidateUserVerificationCodeParamsSmbToolType.Raw | null;
  }
}
