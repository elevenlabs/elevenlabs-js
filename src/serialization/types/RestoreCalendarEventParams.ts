import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  restoreCalendarEventParamsRequest,
  restoreCalendarEventParamsResponse,
} from '../../api/types/RestoreCalendarEventParams';
import type { RestoreCalendarEventParamsSmbToolType } from './RestoreCalendarEventParamsSmbToolType';

export const RestoreCalendarEventParams: core.serialization.Schema<
  RestoreCalendarEventParams.Raw,
  ElevenLabs.RestoreCalendarEventParams
> = restoreCalendarEventParamsResponse;

export declare namespace RestoreCalendarEventParams {
  export interface Raw {
    smb_tool_type?: RestoreCalendarEventParamsSmbToolType.Raw | null;
  }
}
