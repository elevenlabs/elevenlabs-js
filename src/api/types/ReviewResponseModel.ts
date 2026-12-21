import * as core from '../../core';
import {
  ReviewResponseModelReviewStatus,
  reviewResponseModelReviewStatus,
} from './ReviewResponseModelReviewStatus';
import {
  ReviewResponseModelRejectReasonsItem,
  reviewResponseModelRejectReasonsItem,
} from './ReviewResponseModelRejectReasonsItem';

export interface ReviewResponseModel {
  reviewStatus: ReviewResponseModelReviewStatus;
  reviewedAtUnix: number;
  reviewedBy?: string;
  rejectReasons?: ReviewResponseModelRejectReasonsItem[];
  scoresBreakdown?: Record<string, number>;
  rejectedDetails?: string;
  explanation?: string;
}
/**
 * zurg schema for the ReviewResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const reviewResponseModel: core.serialization.Schema<any, ReviewResponseModel> =
  core.serialization.object({
    reviewStatus: core.serialization.property(
      'review_status',
      core.serialization.lazy(() => reviewResponseModelReviewStatus),
    ),
    reviewedAtUnix: core.serialization.property('reviewed_at_unix', core.serialization.number()),
    reviewedBy: core.serialization.property('reviewed_by', core.serialization.string().optional()),
    rejectReasons: core.serialization.property(
      'reject_reasons',
      core.serialization
        .list(core.serialization.lazy(() => reviewResponseModelRejectReasonsItem))
        .optional(),
    ),
    scoresBreakdown: core.serialization.property(
      'scores_breakdown',
      core.serialization
        .record(core.serialization.string(), core.serialization.number())
        .optional(),
    ),
    rejectedDetails: core.serialization.property(
      'rejected_details',
      core.serialization.string().optional(),
    ),
    explanation: core.serialization.string().optional(),
  });
export const reviewResponseModelResponse = reviewResponseModel;
export const reviewResponseModelRequest = reviewResponseModel;
