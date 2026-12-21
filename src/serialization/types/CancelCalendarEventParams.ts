import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  cancelCalendarEventParamsRequest,
  cancelCalendarEventParamsResponse,
} from '../../api/types/CancelCalendarEventParams';
import type { CancelCalendarEventParamsSmbToolType } from './CancelCalendarEventParamsSmbToolType';

export const CancelCalendarEventParams: core.serialization.Schema<
  CancelCalendarEventParams.Raw,
  ElevenLabs.CancelCalendarEventParams
> = cancelCalendarEventParamsResponse;

export declare namespace CancelCalendarEventParams {
  export interface Raw {
    smb_tool_type?: CancelCalendarEventParamsSmbToolType.Raw | null;
  }
}
