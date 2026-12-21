import * as core from '../../core';
import {
  GetBookingSlugStatusParamsSmbToolType,
  getBookingSlugStatusParamsSmbToolType,
} from './GetBookingSlugStatusParamsSmbToolType';

export interface GetBookingSlugStatusParams {
  smbToolType?: GetBookingSlugStatusParamsSmbToolType;
}
/**
 * zurg schema for the GetBookingSlugStatusParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getBookingSlugStatusParams: core.serialization.Schema<
  any,
  GetBookingSlugStatusParams
> = core.serialization.object({
  smbToolType: core.serialization.property(
    'smb_tool_type',
    core.serialization.lazy(() => getBookingSlugStatusParamsSmbToolType).optional(),
  ),
});
export const getBookingSlugStatusParamsResponse = getBookingSlugStatusParams;
export const getBookingSlugStatusParamsRequest = getBookingSlugStatusParams;
