import * as core from '../../core';
import {
  UpdateBookingPageAppearanceParamsSmbToolType,
  updateBookingPageAppearanceParamsSmbToolType,
} from './UpdateBookingPageAppearanceParamsSmbToolType';

export interface UpdateBookingPageAppearanceParams {
  smbToolType?: UpdateBookingPageAppearanceParamsSmbToolType;
}
/**
 * zurg schema for the UpdateBookingPageAppearanceParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateBookingPageAppearanceParams: core.serialization.Schema<
  any,
  UpdateBookingPageAppearanceParams
> = core.serialization.object({
  smbToolType: core.serialization.property(
    'smb_tool_type',
    core.serialization.lazy(() => updateBookingPageAppearanceParamsSmbToolType).optional(),
  ),
});
export const updateBookingPageAppearanceParamsResponse = updateBookingPageAppearanceParams;
export const updateBookingPageAppearanceParamsRequest = updateBookingPageAppearanceParams;
