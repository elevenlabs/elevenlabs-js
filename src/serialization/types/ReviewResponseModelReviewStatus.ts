import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { reviewResponseModelReviewStatus } from '../../api/types/ReviewResponseModelReviewStatus';

export const ReviewResponseModelReviewStatus: core.serialization.Schema<
  ReviewResponseModelReviewStatus.Raw,
  ElevenLabs.ReviewResponseModelReviewStatus
> = reviewResponseModelReviewStatus;

export declare namespace ReviewResponseModelReviewStatus {
  export type Raw = 'approved' | 'edits_required' | 'rejected';
}
