import * as core from '../../core';
import {
  CheckServiceAvailabilityParamsSmbToolType,
  checkServiceAvailabilityParamsSmbToolType,
} from './CheckServiceAvailabilityParamsSmbToolType';

export interface CheckServiceAvailabilityParams {
  smbToolType?: CheckServiceAvailabilityParamsSmbToolType;
}
/**
 * zurg schema for the CheckServiceAvailabilityParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const checkServiceAvailabilityParams: core.serialization.Schema<
  any,
  CheckServiceAvailabilityParams
> = core.serialization.object({
  smbToolType: core.serialization.property(
    'smb_tool_type',
    core.serialization.lazy(() => checkServiceAvailabilityParamsSmbToolType).optional(),
  ),
});
export const checkServiceAvailabilityParamsResponse = checkServiceAvailabilityParams;
export const checkServiceAvailabilityParamsRequest = checkServiceAvailabilityParams;
