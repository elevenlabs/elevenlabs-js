import * as core from '../../core';

export const CancelCalendarEventParamsSmbToolType = {
  CancelCalendarEvent: 'cancel_calendar_event',
} as const;

export type CancelCalendarEventParamsSmbToolType =
  (typeof CancelCalendarEventParamsSmbToolType)[keyof typeof CancelCalendarEventParamsSmbToolType];

export const cancelCalendarEventParamsSmbToolType: core.serialization.Schema<
  any,
  CancelCalendarEventParamsSmbToolType
> = core.serialization.stringLiteral('cancel_calendar_event');
