import * as core from '../../core';
import {
  UpdateCalendarEventParamsSmbToolType,
  updateCalendarEventParamsSmbToolType,
} from './UpdateCalendarEventParamsSmbToolType';

export interface UpdateCalendarEventParams {
  smbToolType?: UpdateCalendarEventParamsSmbToolType;
}
/**
 * zurg schema for the UpdateCalendarEventParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateCalendarEventParams: core.serialization.Schema<any, UpdateCalendarEventParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => updateCalendarEventParamsSmbToolType).optional(),
    ),
  });
export const updateCalendarEventParamsResponse = updateCalendarEventParams;
export const updateCalendarEventParamsRequest = updateCalendarEventParams;
