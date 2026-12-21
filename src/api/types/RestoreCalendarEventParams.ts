import * as core from '../../core';
import {
  RestoreCalendarEventParamsSmbToolType,
  restoreCalendarEventParamsSmbToolType,
} from './RestoreCalendarEventParamsSmbToolType';

export interface RestoreCalendarEventParams {
  smbToolType?: RestoreCalendarEventParamsSmbToolType;
}
/**
 * zurg schema for the RestoreCalendarEventParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const restoreCalendarEventParams: core.serialization.Schema<
  any,
  RestoreCalendarEventParams
> = core.serialization.object({
  smbToolType: core.serialization.property(
    'smb_tool_type',
    core.serialization.lazy(() => restoreCalendarEventParamsSmbToolType).optional(),
  ),
});
export const restoreCalendarEventParamsResponse = restoreCalendarEventParams;
export const restoreCalendarEventParamsRequest = restoreCalendarEventParams;
