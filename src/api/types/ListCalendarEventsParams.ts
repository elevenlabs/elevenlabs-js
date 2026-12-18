import * as core from '../../core';
import {
  ListCalendarEventsParamsSmbToolType,
  listCalendarEventsParamsSmbToolType,
} from './ListCalendarEventsParamsSmbToolType';

export interface ListCalendarEventsParams {
  smbToolType?: ListCalendarEventsParamsSmbToolType;
  includeCancelled?: boolean;
}
/**
 * zurg schema for the ListCalendarEventsParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const listCalendarEventsParams: core.serialization.Schema<any, ListCalendarEventsParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => listCalendarEventsParamsSmbToolType).optional(),
    ),
    includeCancelled: core.serialization.property(
      'include_cancelled',
      core.serialization.boolean().optional(),
    ),
  });
export const listCalendarEventsParamsResponse = listCalendarEventsParams;
export const listCalendarEventsParamsRequest = listCalendarEventsParams;
