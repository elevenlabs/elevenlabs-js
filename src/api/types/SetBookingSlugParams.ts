import * as core from '../../core';
import {
  SetBookingSlugParamsSmbToolType,
  setBookingSlugParamsSmbToolType,
} from './SetBookingSlugParamsSmbToolType';

export interface SetBookingSlugParams {
  smbToolType?: SetBookingSlugParamsSmbToolType;
}
/**
 * zurg schema for the SetBookingSlugParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const setBookingSlugParams: core.serialization.Schema<any, SetBookingSlugParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => setBookingSlugParamsSmbToolType).optional(),
    ),
  });
export const setBookingSlugParamsResponse = setBookingSlugParams;
export const setBookingSlugParamsRequest = setBookingSlugParams;
