import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  deleteCalendarEventParamsRequest,
  deleteCalendarEventParamsResponse,
} from '../../api/types/DeleteCalendarEventParams';
import type { DeleteCalendarEventParamsSmbToolType } from './DeleteCalendarEventParamsSmbToolType';

export const DeleteCalendarEventParams: core.serialization.Schema<
  DeleteCalendarEventParams.Raw,
  ElevenLabs.DeleteCalendarEventParams
> = deleteCalendarEventParamsResponse;

export declare namespace DeleteCalendarEventParams {
  export interface Raw {
    smb_tool_type?: DeleteCalendarEventParamsSmbToolType.Raw | null;
  }
}
