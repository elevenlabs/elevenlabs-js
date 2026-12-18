import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { branchProtectionStatus } from '../../api/types/BranchProtectionStatus';

export const BranchProtectionStatus: core.serialization.Schema<
  BranchProtectionStatus.Raw,
  ElevenLabs.BranchProtectionStatus
> = branchProtectionStatus;

export declare namespace BranchProtectionStatus {
  export type Raw = 'writer_perms_required' | 'admin_perms_required';
}
