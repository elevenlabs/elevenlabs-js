import * as core from '../../core';
import {
  CancelCalendarEventParamsSmbToolType,
  cancelCalendarEventParamsSmbToolType,
} from './CancelCalendarEventParamsSmbToolType';

export interface CancelCalendarEventParams {
  smbToolType?: CancelCalendarEventParamsSmbToolType;
}
/**
 * zurg schema for the CancelCalendarEventParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const cancelCalendarEventParams: core.serialization.Schema<any, CancelCalendarEventParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => cancelCalendarEventParamsSmbToolType).optional(),
    ),
  });
export const cancelCalendarEventParamsResponse = cancelCalendarEventParams;
export const cancelCalendarEventParamsRequest = cancelCalendarEventParams;
