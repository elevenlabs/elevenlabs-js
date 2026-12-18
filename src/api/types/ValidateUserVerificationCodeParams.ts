import * as core from '../../core';
import {
  ValidateUserVerificationCodeParamsSmbToolType,
  validateUserVerificationCodeParamsSmbToolType,
} from './ValidateUserVerificationCodeParamsSmbToolType';

export interface ValidateUserVerificationCodeParams {
  smbToolType?: ValidateUserVerificationCodeParamsSmbToolType;
}
/**
 * zurg schema for the ValidateUserVerificationCodeParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const validateUserVerificationCodeParams: core.serialization.Schema<
  any,
  ValidateUserVerificationCodeParams
> = core.serialization.object({
  smbToolType: core.serialization.property(
    'smb_tool_type',
    core.serialization.lazy(() => validateUserVerificationCodeParamsSmbToolType).optional(),
  ),
});
export const validateUserVerificationCodeParamsResponse = validateUserVerificationCodeParams;
export const validateUserVerificationCodeParamsRequest = validateUserVerificationCodeParams;
