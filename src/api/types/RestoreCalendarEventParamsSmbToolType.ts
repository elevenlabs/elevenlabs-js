import * as core from '../../core';

export const RestoreCalendarEventParamsSmbToolType = {
  RestoreCalendarEvent: 'restore_calendar_event',
} as const;

export type RestoreCalendarEventParamsSmbToolType =
  (typeof RestoreCalendarEventParamsSmbToolType)[keyof typeof RestoreCalendarEventParamsSmbToolType];

export const restoreCalendarEventParamsSmbToolType: core.serialization.Schema<
  any,
  RestoreCalendarEventParamsSmbToolType
> = core.serialization.stringLiteral('restore_calendar_event');
