import * as core from '../../core';
import {
  TriggerUserVerificationParamsSmbToolType,
  triggerUserVerificationParamsSmbToolType,
} from './TriggerUserVerificationParamsSmbToolType';

export interface TriggerUserVerificationParams {
  smbToolType?: TriggerUserVerificationParamsSmbToolType;
}
/**
 * zurg schema for the TriggerUserVerificationParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const triggerUserVerificationParams: core.serialization.Schema<
  any,
  TriggerUserVerificationParams
> = core.serialization.object({
  smbToolType: core.serialization.property(
    'smb_tool_type',
    core.serialization.lazy(() => triggerUserVerificationParamsSmbToolType).optional(),
  ),
});
export const triggerUserVerificationParamsResponse = triggerUserVerificationParams;
export const triggerUserVerificationParamsRequest = triggerUserVerificationParams;
