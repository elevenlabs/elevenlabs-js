import * as core from '../../core';

export const DeleteStaffParamsSmbToolType = {
  DeleteStaff: 'delete_staff',
} as const;

export type DeleteStaffParamsSmbToolType =
  (typeof DeleteStaffParamsSmbToolType)[keyof typeof DeleteStaffParamsSmbToolType];

export const deleteStaffParamsSmbToolType: core.serialization.Schema<
  any,
  DeleteStaffParamsSmbToolType
> = core.serialization.stringLiteral('delete_staff');
