import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  transferBranchInfoTrafficSplitRequest,
  transferBranchInfoTrafficSplitResponse,
} from '../../api/types/TransferBranchInfoTrafficSplit';
import type { TransferBranchInfoTrafficSplitBranchReason } from './TransferBranchInfoTrafficSplitBranchReason';

export const TransferBranchInfoTrafficSplit: core.serialization.Schema<
  TransferBranchInfoTrafficSplit.Raw,
  ElevenLabs.TransferBranchInfoTrafficSplit
> = transferBranchInfoTrafficSplitResponse as unknown as core.serialization.Schema<
  TransferBranchInfoTrafficSplit.Raw,
  ElevenLabs.TransferBranchInfoTrafficSplit
>;

export declare namespace TransferBranchInfoTrafficSplit {
  export interface Raw {
    branch_reason: TransferBranchInfoTrafficSplitBranchReason.Raw;
    branch_id: string;
    traffic_percentage: number;
  }
}
