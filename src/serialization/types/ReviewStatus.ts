import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { reviewStatus } from '../../api/types/ReviewStatus';

export const ReviewStatus: core.serialization.Schema<ReviewStatus.Raw, ElevenLabs.ReviewStatus> =
  reviewStatus;

export declare namespace ReviewStatus {
  export type Raw =
    | 'not_requested'
    | 'pending'
    | 'declined'
    | 'declined_resubmittable'
    | 'allowed'
    | 'allowed_with_changes';
}
