import * as core from '../../core';
import {
  UpdateHolidayParamsSmbToolType,
  updateHolidayParamsSmbToolType,
} from './UpdateHolidayParamsSmbToolType';

export interface UpdateHolidayParams {
  smbToolType?: UpdateHolidayParamsSmbToolType;
}
/**
 * zurg schema for the UpdateHolidayParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateHolidayParams: core.serialization.Schema<any, UpdateHolidayParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => updateHolidayParamsSmbToolType).optional(),
    ),
  });
export const updateHolidayParamsResponse = updateHolidayParams;
export const updateHolidayParamsRequest = updateHolidayParams;
