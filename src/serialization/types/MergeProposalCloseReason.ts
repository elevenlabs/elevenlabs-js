import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { mergeProposalCloseReason } from '../../api/types/MergeProposalCloseReason';

export const MergeProposalCloseReason: core.serialization.Schema<
  MergeProposalCloseReason.Raw,
  ElevenLabs.MergeProposalCloseReason
> = mergeProposalCloseReason;

export declare namespace MergeProposalCloseReason {
  export type Raw = 'withdrawn' | 'rejected' | 'branch_archived';
}
