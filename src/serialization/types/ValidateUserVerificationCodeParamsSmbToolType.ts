import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { validateUserVerificationCodeParamsSmbToolType } from '../../api/types/ValidateUserVerificationCodeParamsSmbToolType';

export const ValidateUserVerificationCodeParamsSmbToolType: core.serialization.Schema<
  ValidateUserVerificationCodeParamsSmbToolType.Raw,
  ElevenLabs.ValidateUserVerificationCodeParamsSmbToolType
> = validateUserVerificationCodeParamsSmbToolType;

export declare namespace ValidateUserVerificationCodeParamsSmbToolType {
  export type Raw = 'validate_user_verification_code';
}
