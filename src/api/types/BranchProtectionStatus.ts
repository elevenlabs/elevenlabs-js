import * as core from '../../core';

export const BranchProtectionStatus = {
  WriterPermsRequired: 'writer_perms_required',
  AdminPermsRequired: 'admin_perms_required',
} as const;

export type BranchProtectionStatus =
  (typeof BranchProtectionStatus)[keyof typeof BranchProtectionStatus];

export const branchProtectionStatus: core.serialization.Schema<any, BranchProtectionStatus> =
  core.serialization.enum_(['writer_perms_required', 'admin_perms_required']);
