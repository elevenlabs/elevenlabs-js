import * as core from '../../core';

export const HolidayType = {
  Closed: 'closed',
  Override: 'override',
} as const;

export type HolidayType = (typeof HolidayType)[keyof typeof HolidayType];

export const holidayType: core.serialization.Schema<any, HolidayType> = core.serialization.enum_([
  'closed',
  'override',
]);
