import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { mergeProposalReviewState } from '../../api/types/MergeProposalReviewState';

export const MergeProposalReviewState: core.serialization.Schema<
  MergeProposalReviewState.Raw,
  ElevenLabs.MergeProposalReviewState
> = mergeProposalReviewState;

export declare namespace MergeProposalReviewState {
  export type Raw = 'approved' | 'changes_requested';
}
