import * as core from '../../core';

export const GetScheduleParamsSmbToolType = {
  GetSchedule: 'get_schedule',
} as const;

export type GetScheduleParamsSmbToolType =
  (typeof GetScheduleParamsSmbToolType)[keyof typeof GetScheduleParamsSmbToolType];

export const getScheduleParamsSmbToolType: core.serialization.Schema<
  any,
  GetScheduleParamsSmbToolType
> = core.serialization.stringLiteral('get_schedule');
