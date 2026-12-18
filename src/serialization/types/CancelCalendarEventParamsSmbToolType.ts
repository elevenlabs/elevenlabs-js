import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { cancelCalendarEventParamsSmbToolType } from '../../api/types/CancelCalendarEventParamsSmbToolType';

export const CancelCalendarEventParamsSmbToolType: core.serialization.Schema<
  CancelCalendarEventParamsSmbToolType.Raw,
  ElevenLabs.CancelCalendarEventParamsSmbToolType
> = cancelCalendarEventParamsSmbToolType;

export declare namespace CancelCalendarEventParamsSmbToolType {
  export type Raw = 'cancel_calendar_event';
}
