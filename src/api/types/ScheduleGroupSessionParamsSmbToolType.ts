import * as core from '../../core';

export const ScheduleGroupSessionParamsSmbToolType = {
  ScheduleGroupSession: 'schedule_group_session',
} as const;

export type ScheduleGroupSessionParamsSmbToolType =
  (typeof ScheduleGroupSessionParamsSmbToolType)[keyof typeof ScheduleGroupSessionParamsSmbToolType];

export const scheduleGroupSessionParamsSmbToolType: core.serialization.Schema<
  any,
  ScheduleGroupSessionParamsSmbToolType
> = core.serialization.stringLiteral('schedule_group_session');
