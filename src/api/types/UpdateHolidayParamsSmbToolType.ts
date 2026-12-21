import * as core from '../../core';

export const UpdateHolidayParamsSmbToolType = {
  UpdateHoliday: 'update_holiday',
} as const;

export type UpdateHolidayParamsSmbToolType =
  (typeof UpdateHolidayParamsSmbToolType)[keyof typeof UpdateHolidayParamsSmbToolType];

export const updateHolidayParamsSmbToolType: core.serialization.Schema<
  any,
  UpdateHolidayParamsSmbToolType
> = core.serialization.stringLiteral('update_holiday');
