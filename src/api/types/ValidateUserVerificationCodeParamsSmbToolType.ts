import * as core from '../../core';

export const ValidateUserVerificationCodeParamsSmbToolType = {
  ValidateUserVerificationCode: 'validate_user_verification_code',
} as const;

export type ValidateUserVerificationCodeParamsSmbToolType =
  (typeof ValidateUserVerificationCodeParamsSmbToolType)[keyof typeof ValidateUserVerificationCodeParamsSmbToolType];

export const validateUserVerificationCodeParamsSmbToolType: core.serialization.Schema<
  any,
  ValidateUserVerificationCodeParamsSmbToolType
> = core.serialization.stringLiteral('validate_user_verification_code');
