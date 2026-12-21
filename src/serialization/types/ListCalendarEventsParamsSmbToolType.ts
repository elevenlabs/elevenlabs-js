import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { listCalendarEventsParamsSmbToolType } from '../../api/types/ListCalendarEventsParamsSmbToolType';

export const ListCalendarEventsParamsSmbToolType: core.serialization.Schema<
  ListCalendarEventsParamsSmbToolType.Raw,
  ElevenLabs.ListCalendarEventsParamsSmbToolType
> = listCalendarEventsParamsSmbToolType;

export declare namespace ListCalendarEventsParamsSmbToolType {
  export type Raw = 'list_calendar_events';
}
