import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  transferBranchInfoConfiguredRequest,
  transferBranchInfoConfiguredResponse,
} from '../../api/types/TransferBranchInfoConfigured';
import type { TransferBranchInfoConfiguredBranchReason } from './TransferBranchInfoConfiguredBranchReason';

export const TransferBranchInfoConfigured: core.serialization.Schema<
  TransferBranchInfoConfigured.Raw,
  ElevenLabs.TransferBranchInfoConfigured
> = transferBranchInfoConfiguredResponse as unknown as core.serialization.Schema<
  TransferBranchInfoConfigured.Raw,
  ElevenLabs.TransferBranchInfoConfigured
>;

export declare namespace TransferBranchInfoConfigured {
  export interface Raw {
    branch_reason: TransferBranchInfoConfiguredBranchReason.Raw;
    branch_id: string;
  }
}
