import * as core from '../../core';

export const ListStaffParamsSmbToolType = {
  ListStaff: 'list_staff',
} as const;

export type ListStaffParamsSmbToolType =
  (typeof ListStaffParamsSmbToolType)[keyof typeof ListStaffParamsSmbToolType];

export const listStaffParamsSmbToolType: core.serialization.Schema<
  any,
  ListStaffParamsSmbToolType
> = core.serialization.stringLiteral('list_staff');
