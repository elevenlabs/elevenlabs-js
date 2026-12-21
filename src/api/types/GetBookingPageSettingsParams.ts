import * as core from '../../core';
import {
  GetBookingPageSettingsParamsSmbToolType,
  getBookingPageSettingsParamsSmbToolType,
} from './GetBookingPageSettingsParamsSmbToolType';

export interface GetBookingPageSettingsParams {
  smbToolType?: GetBookingPageSettingsParamsSmbToolType;
}
/**
 * zurg schema for the GetBookingPageSettingsParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getBookingPageSettingsParams: core.serialization.Schema<
  any,
  GetBookingPageSettingsParams
> = core.serialization.object({
  smbToolType: core.serialization.property(
    'smb_tool_type',
    core.serialization.lazy(() => getBookingPageSettingsParamsSmbToolType).optional(),
  ),
});
export const getBookingPageSettingsParamsResponse = getBookingPageSettingsParams;
export const getBookingPageSettingsParamsRequest = getBookingPageSettingsParams;
