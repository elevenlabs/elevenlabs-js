import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { reviewResponseModelRejectReasonsItem } from '../../api/types/ReviewResponseModelRejectReasonsItem';

export const ReviewResponseModelRejectReasonsItem: core.serialization.Schema<
  ReviewResponseModelRejectReasonsItem.Raw,
  ElevenLabs.ReviewResponseModelRejectReasonsItem
> = reviewResponseModelRejectReasonsItem;

export declare namespace ReviewResponseModelRejectReasonsItem {
  export type Raw =
    | 'lacks_structure'
    | 'doesnt_open'
    | 'not_literary_work'
    | 'language_not_supported'
    | 'too_short'
    | 'duplicate'
    | 'promotional'
    | 'formatting_issues'
    | 'low_quality'
    | 'metadata_incomplete'
    | 'metadata_inaccurate'
    | 'typos'
    | 'review_error'
    | 'spam'
    | 'legal_violation'
    | 'content_policy'
    | 'public_domain'
    | 'other';
}
