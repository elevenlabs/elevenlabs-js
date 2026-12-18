import * as core from '../../core';

export const UpdateStaffParamsSmbToolType = {
  UpdateStaff: 'update_staff',
} as const;

export type UpdateStaffParamsSmbToolType =
  (typeof UpdateStaffParamsSmbToolType)[keyof typeof UpdateStaffParamsSmbToolType];

export const updateStaffParamsSmbToolType: core.serialization.Schema<
  any,
  UpdateStaffParamsSmbToolType
> = core.serialization.stringLiteral('update_staff');
