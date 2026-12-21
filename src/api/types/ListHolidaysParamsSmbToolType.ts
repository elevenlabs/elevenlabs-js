import * as core from '../../core';

export const ListHolidaysParamsSmbToolType = {
  ListHolidays: 'list_holidays',
} as const;

export type ListHolidaysParamsSmbToolType =
  (typeof ListHolidaysParamsSmbToolType)[keyof typeof ListHolidaysParamsSmbToolType];

export const listHolidaysParamsSmbToolType: core.serialization.Schema<
  any,
  ListHolidaysParamsSmbToolType
> = core.serialization.stringLiteral('list_holidays');
