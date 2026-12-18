import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { mergeProposalReviewReviewerRole } from '../../api/types/MergeProposalReviewReviewerRole';

export const MergeProposalReviewReviewerRole: core.serialization.Schema<
  MergeProposalReviewReviewerRole.Raw,
  ElevenLabs.MergeProposalReviewReviewerRole
> = mergeProposalReviewReviewerRole;

export declare namespace MergeProposalReviewReviewerRole {
  export type Raw = 'admin' | 'editor' | 'commenter' | 'viewer';
}
