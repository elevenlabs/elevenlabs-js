import * as core from '../../core';
import {
  GetScheduleParamsSmbToolType,
  getScheduleParamsSmbToolType,
} from './GetScheduleParamsSmbToolType';

export interface GetScheduleParams {
  smbToolType?: GetScheduleParamsSmbToolType;
  includeLocationFilter?: boolean;
}
/**
 * zurg schema for the GetScheduleParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getScheduleParams: core.serialization.Schema<any, GetScheduleParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => getScheduleParamsSmbToolType).optional(),
    ),
    includeLocationFilter: core.serialization.property(
      'include_location_filter',
      core.serialization.boolean().optional(),
    ),
  });
export const getScheduleParamsResponse = getScheduleParams;
export const getScheduleParamsRequest = getScheduleParams;
