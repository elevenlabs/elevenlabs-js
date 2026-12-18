import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { deleteCalendarEventParamsSmbToolType } from '../../api/types/DeleteCalendarEventParamsSmbToolType';

export const DeleteCalendarEventParamsSmbToolType: core.serialization.Schema<
  DeleteCalendarEventParamsSmbToolType.Raw,
  ElevenLabs.DeleteCalendarEventParamsSmbToolType
> = deleteCalendarEventParamsSmbToolType;

export declare namespace DeleteCalendarEventParamsSmbToolType {
  export type Raw = 'delete_calendar_event';
}
