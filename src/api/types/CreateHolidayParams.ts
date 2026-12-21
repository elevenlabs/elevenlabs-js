import * as core from '../../core';
import {
  CreateHolidayParamsSmbToolType,
  createHolidayParamsSmbToolType,
} from './CreateHolidayParamsSmbToolType';

export interface CreateHolidayParams {
  smbToolType?: CreateHolidayParamsSmbToolType;
}
/**
 * zurg schema for the CreateHolidayParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createHolidayParams: core.serialization.Schema<any, CreateHolidayParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => createHolidayParamsSmbToolType).optional(),
    ),
  });
export const createHolidayParamsResponse = createHolidayParams;
export const createHolidayParamsRequest = createHolidayParams;
