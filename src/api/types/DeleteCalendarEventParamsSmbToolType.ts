import * as core from '../../core';

export const DeleteCalendarEventParamsSmbToolType = {
  DeleteCalendarEvent: 'delete_calendar_event',
} as const;

export type DeleteCalendarEventParamsSmbToolType =
  (typeof DeleteCalendarEventParamsSmbToolType)[keyof typeof DeleteCalendarEventParamsSmbToolType];

export const deleteCalendarEventParamsSmbToolType: core.serialization.Schema<
  any,
  DeleteCalendarEventParamsSmbToolType
> = core.serialization.stringLiteral('delete_calendar_event');
