import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  mergeProposalReviewRequest,
  mergeProposalReviewResponse,
} from '../../api/types/MergeProposalReview';
import type { MergeProposalReviewReviewerRole } from './MergeProposalReviewReviewerRole';
import type { MergeProposalReviewState } from './MergeProposalReviewState';

export const MergeProposalReview: core.serialization.Schema<
  MergeProposalReview.Raw,
  ElevenLabs.MergeProposalReview
> = mergeProposalReviewResponse;

export declare namespace MergeProposalReview {
  export interface Raw {
    user_id: string;
    state: MergeProposalReviewState.Raw;
    submitted_at: number;
    comment?: string | null;
    reviewer_role?: MergeProposalReviewReviewerRole.Raw | null;
  }
}
