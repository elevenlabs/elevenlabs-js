import * as core from '../../core';

export const UpdateCalendarEventParamsSmbToolType = {
  UpdateCalendarEvent: 'update_calendar_event',
} as const;

export type UpdateCalendarEventParamsSmbToolType =
  (typeof UpdateCalendarEventParamsSmbToolType)[keyof typeof UpdateCalendarEventParamsSmbToolType];

export const updateCalendarEventParamsSmbToolType: core.serialization.Schema<
  any,
  UpdateCalendarEventParamsSmbToolType
> = core.serialization.stringLiteral('update_calendar_event');
