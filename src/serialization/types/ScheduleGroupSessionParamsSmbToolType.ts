import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { scheduleGroupSessionParamsSmbToolType } from '../../api/types/ScheduleGroupSessionParamsSmbToolType';

export const ScheduleGroupSessionParamsSmbToolType: core.serialization.Schema<
  ScheduleGroupSessionParamsSmbToolType.Raw,
  ElevenLabs.ScheduleGroupSessionParamsSmbToolType
> = scheduleGroupSessionParamsSmbToolType;

export declare namespace ScheduleGroupSessionParamsSmbToolType {
  export type Raw = 'schedule_group_session';
}
