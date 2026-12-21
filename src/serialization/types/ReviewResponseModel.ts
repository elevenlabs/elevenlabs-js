import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  reviewResponseModelRequest,
  reviewResponseModelResponse,
} from '../../api/types/ReviewResponseModel';
import type { ReviewResponseModelRejectReasonsItem } from './ReviewResponseModelRejectReasonsItem';
import type { ReviewResponseModelReviewStatus } from './ReviewResponseModelReviewStatus';

export const ReviewResponseModel: core.serialization.Schema<
  ReviewResponseModel.Raw,
  ElevenLabs.ReviewResponseModel
> = reviewResponseModelResponse;

export declare namespace ReviewResponseModel {
  export interface Raw {
    review_status: ReviewResponseModelReviewStatus.Raw;
    reviewed_at_unix: number;
    reviewed_by?: string | null;
    reject_reasons?: ReviewResponseModelRejectReasonsItem.Raw[] | null;
    scores_breakdown?: Record<string, number> | null;
    rejected_details?: string | null;
    explanation?: string | null;
  }
}
