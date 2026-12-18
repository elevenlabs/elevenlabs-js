import * as core from '../../core';
import {
  DeleteHolidayParamsSmbToolType,
  deleteHolidayParamsSmbToolType,
} from './DeleteHolidayParamsSmbToolType';

export interface DeleteHolidayParams {
  smbToolType?: DeleteHolidayParamsSmbToolType;
}
/**
 * zurg schema for the DeleteHolidayParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const deleteHolidayParams: core.serialization.Schema<any, DeleteHolidayParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => deleteHolidayParamsSmbToolType).optional(),
    ),
  });
export const deleteHolidayParamsResponse = deleteHolidayParams;
export const deleteHolidayParamsRequest = deleteHolidayParams;
