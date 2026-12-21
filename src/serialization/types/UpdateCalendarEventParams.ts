import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  updateCalendarEventParamsRequest,
  updateCalendarEventParamsResponse,
} from '../../api/types/UpdateCalendarEventParams';
import type { UpdateCalendarEventParamsSmbToolType } from './UpdateCalendarEventParamsSmbToolType';

export const UpdateCalendarEventParams: core.serialization.Schema<
  UpdateCalendarEventParams.Raw,
  ElevenLabs.UpdateCalendarEventParams
> = updateCalendarEventParamsResponse;

export declare namespace UpdateCalendarEventParams {
  export interface Raw {
    smb_tool_type?: UpdateCalendarEventParamsSmbToolType.Raw | null;
  }
}
