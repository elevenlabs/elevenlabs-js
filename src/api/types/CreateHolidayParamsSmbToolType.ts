import * as core from '../../core';

export const CreateHolidayParamsSmbToolType = {
  CreateHoliday: 'create_holiday',
} as const;

export type CreateHolidayParamsSmbToolType =
  (typeof CreateHolidayParamsSmbToolType)[keyof typeof CreateHolidayParamsSmbToolType];

export const createHolidayParamsSmbToolType: core.serialization.Schema<
  any,
  CreateHolidayParamsSmbToolType
> = core.serialization.stringLiteral('create_holiday');
