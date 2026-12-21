import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  branchSyncStatusRequest,
  branchSyncStatusResponse,
} from '../../api/types/BranchSyncStatus';
import type { AutoRebaseAttempt } from './AutoRebaseAttempt';

export const BranchSyncStatus: core.serialization.Schema<
  BranchSyncStatus.Raw,
  ElevenLabs.BranchSyncStatus
> = branchSyncStatusResponse;

export declare namespace BranchSyncStatus {
  export interface Raw {
    branch_id: string;
    last_attempt?: AutoRebaseAttempt.Raw | null;
  }
}
