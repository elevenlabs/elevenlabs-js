import * as core from '../../core';
import {
  UpdateBookingPageSettingsParamsSmbToolType,
  updateBookingPageSettingsParamsSmbToolType,
} from './UpdateBookingPageSettingsParamsSmbToolType';

export interface UpdateBookingPageSettingsParams {
  smbToolType?: UpdateBookingPageSettingsParamsSmbToolType;
}
/**
 * zurg schema for the UpdateBookingPageSettingsParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateBookingPageSettingsParams: core.serialization.Schema<
  any,
  UpdateBookingPageSettingsParams
> = core.serialization.object({
  smbToolType: core.serialization.property(
    'smb_tool_type',
    core.serialization.lazy(() => updateBookingPageSettingsParamsSmbToolType).optional(),
  ),
});
export const updateBookingPageSettingsParamsResponse = updateBookingPageSettingsParams;
export const updateBookingPageSettingsParamsRequest = updateBookingPageSettingsParams;
