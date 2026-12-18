import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { updateCalendarEventParamsSmbToolType } from '../../api/types/UpdateCalendarEventParamsSmbToolType';

export const UpdateCalendarEventParamsSmbToolType: core.serialization.Schema<
  UpdateCalendarEventParamsSmbToolType.Raw,
  ElevenLabs.UpdateCalendarEventParamsSmbToolType
> = updateCalendarEventParamsSmbToolType;

export declare namespace UpdateCalendarEventParamsSmbToolType {
  export type Raw = 'update_calendar_event';
}
