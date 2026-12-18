import * as core from '../../core';

export const ListCalendarEventsParamsSmbToolType = {
  ListCalendarEvents: 'list_calendar_events',
} as const;

export type ListCalendarEventsParamsSmbToolType =
  (typeof ListCalendarEventsParamsSmbToolType)[keyof typeof ListCalendarEventsParamsSmbToolType];

export const listCalendarEventsParamsSmbToolType: core.serialization.Schema<
  any,
  ListCalendarEventsParamsSmbToolType
> = core.serialization.stringLiteral('list_calendar_events');
