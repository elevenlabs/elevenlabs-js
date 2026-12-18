import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { restoreCalendarEventParamsSmbToolType } from '../../api/types/RestoreCalendarEventParamsSmbToolType';

export const RestoreCalendarEventParamsSmbToolType: core.serialization.Schema<
  RestoreCalendarEventParamsSmbToolType.Raw,
  ElevenLabs.RestoreCalendarEventParamsSmbToolType
> = restoreCalendarEventParamsSmbToolType;

export declare namespace RestoreCalendarEventParamsSmbToolType {
  export type Raw = 'restore_calendar_event';
}
