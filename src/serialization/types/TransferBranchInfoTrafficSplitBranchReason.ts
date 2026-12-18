import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { transferBranchInfoTrafficSplitBranchReason } from '../../api/types/TransferBranchInfoTrafficSplitBranchReason';

export const TransferBranchInfoTrafficSplitBranchReason: core.serialization.Schema<
  TransferBranchInfoTrafficSplitBranchReason.Raw,
  ElevenLabs.TransferBranchInfoTrafficSplitBranchReason
> = transferBranchInfoTrafficSplitBranchReason;

export declare namespace TransferBranchInfoTrafficSplitBranchReason {
  export type Raw = 'traffic_split';
}
