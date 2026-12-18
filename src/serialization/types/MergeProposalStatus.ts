import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { mergeProposalStatus } from '../../api/types/MergeProposalStatus';

export const MergeProposalStatus: core.serialization.Schema<
  MergeProposalStatus.Raw,
  ElevenLabs.MergeProposalStatus
> = mergeProposalStatus;

export declare namespace MergeProposalStatus {
  export type Raw = 'open' | 'merged' | 'closed';
}
