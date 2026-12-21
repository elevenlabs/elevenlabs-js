import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  mergeProposalCommentRequest,
  mergeProposalCommentResponse,
} from '../../api/types/MergeProposalComment';

export const MergeProposalComment: core.serialization.Schema<
  MergeProposalComment.Raw,
  ElevenLabs.MergeProposalComment
> = mergeProposalCommentResponse;

export declare namespace MergeProposalComment {
  export interface Raw {
    id: string;
    user_id: string;
    body: string;
    created_at: number;
  }
}
