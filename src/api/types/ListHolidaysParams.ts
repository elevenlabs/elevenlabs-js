import * as core from '../../core';
import {
  ListHolidaysParamsSmbToolType,
  listHolidaysParamsSmbToolType,
} from './ListHolidaysParamsSmbToolType';

export interface ListHolidaysParams {
  smbToolType?: ListHolidaysParamsSmbToolType;
}
/**
 * zurg schema for the ListHolidaysParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const listHolidaysParams: core.serialization.Schema<any, ListHolidaysParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => listHolidaysParamsSmbToolType).optional(),
    ),
  });
export const listHolidaysParamsResponse = listHolidaysParams;
export const listHolidaysParamsRequest = listHolidaysParams;
