import * as core from '../../core';

export const TimeOffType = {
  Staff: 'staff',
  Asset: 'asset',
  Location: 'location',
} as const;

export type TimeOffType = (typeof TimeOffType)[keyof typeof TimeOffType];

export const timeOffType: core.serialization.Schema<any, TimeOffType> = core.serialization.enum_([
  'staff',
  'asset',
  'location',
]);
