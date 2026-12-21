import * as core from '../../core';

export const OwnerListStaffParamsSmbToolType = {
  OwnerListStaff: 'owner_list_staff',
} as const;

export type OwnerListStaffParamsSmbToolType =
  (typeof OwnerListStaffParamsSmbToolType)[keyof typeof OwnerListStaffParamsSmbToolType];

export const ownerListStaffParamsSmbToolType: core.serialization.Schema<
  any,
  OwnerListStaffParamsSmbToolType
> = core.serialization.stringLiteral('owner_list_staff');
