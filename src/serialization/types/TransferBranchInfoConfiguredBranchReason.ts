import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { transferBranchInfoConfiguredBranchReason } from '../../api/types/TransferBranchInfoConfiguredBranchReason';

export const TransferBranchInfoConfiguredBranchReason: core.serialization.Schema<
  TransferBranchInfoConfiguredBranchReason.Raw,
  ElevenLabs.TransferBranchInfoConfiguredBranchReason
> = transferBranchInfoConfiguredBranchReason;

export declare namespace TransferBranchInfoConfiguredBranchReason {
  export type Raw = 'configured';
}
