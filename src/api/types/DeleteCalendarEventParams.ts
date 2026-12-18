import * as core from '../../core';
import {
  DeleteCalendarEventParamsSmbToolType,
  deleteCalendarEventParamsSmbToolType,
} from './DeleteCalendarEventParamsSmbToolType';

/**
 * Permanently remove a previously-cancelled calendar event.

This delete tool is the irreversible follow-up to cancel_calendar_event.
The backend rejects the call (422) if the event hasn't been
cancelled yet, so the only safe path is cancel-then-delete.
 */
export interface DeleteCalendarEventParams {
  smbToolType?: DeleteCalendarEventParamsSmbToolType;
}
/**
 * zurg schema for the DeleteCalendarEventParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const deleteCalendarEventParams: core.serialization.Schema<any, DeleteCalendarEventParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => deleteCalendarEventParamsSmbToolType).optional(),
    ),
  });
export const deleteCalendarEventParamsResponse = deleteCalendarEventParams;
export const deleteCalendarEventParamsRequest = deleteCalendarEventParams;
