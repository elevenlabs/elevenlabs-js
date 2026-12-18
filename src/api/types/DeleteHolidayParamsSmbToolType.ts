import * as core from '../../core';

export const DeleteHolidayParamsSmbToolType = {
  DeleteHoliday: 'delete_holiday',
} as const;

export type DeleteHolidayParamsSmbToolType =
  (typeof DeleteHolidayParamsSmbToolType)[keyof typeof DeleteHolidayParamsSmbToolType];

export const deleteHolidayParamsSmbToolType: core.serialization.Schema<
  any,
  DeleteHolidayParamsSmbToolType
> = core.serialization.stringLiteral('delete_holiday');
