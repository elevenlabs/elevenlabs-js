import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  scheduleGroupSessionParamsRequest,
  scheduleGroupSessionParamsResponse,
} from '../../api/types/ScheduleGroupSessionParams';
import type { ScheduleGroupSessionParamsSmbToolType } from './ScheduleGroupSessionParamsSmbToolType';

export const ScheduleGroupSessionParams: core.serialization.Schema<
  ScheduleGroupSessionParams.Raw,
  ElevenLabs.ScheduleGroupSessionParams
> = scheduleGroupSessionParamsResponse;

export declare namespace ScheduleGroupSessionParams {
  export interface Raw {
    smb_tool_type?: ScheduleGroupSessionParamsSmbToolType.Raw | null;
  }
}
