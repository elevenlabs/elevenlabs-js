import * as core from '../../core';

export const CreateStaffParamsSmbToolType = {
  CreateStaff: 'create_staff',
} as const;

export type CreateStaffParamsSmbToolType =
  (typeof CreateStaffParamsSmbToolType)[keyof typeof CreateStaffParamsSmbToolType];

export const createStaffParamsSmbToolType: core.serialization.Schema<
  any,
  CreateStaffParamsSmbToolType
> = core.serialization.stringLiteral('create_staff');
