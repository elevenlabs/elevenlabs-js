import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { reviewResponseModelRejectReasonsItem } from '../../api/types/ReviewResponseModelRejectReasonsItem';
import type { ReviewResponseModelRejectReasonsItem } from './ReviewResponseModelRejectReasonsItem';

export const ReviewResponseModelRejectReasons: core.serialization.Schema<
  ReviewResponseModelRejectReasons.Raw,
  ElevenLabs.ReviewResponseModelRejectReasons
> = core.serialization.list(core.serialization.lazy(() => reviewResponseModelRejectReasonsItem));

export declare namespace ReviewResponseModelRejectReasons {
  export type Raw = ReviewResponseModelRejectReasonsItem.Raw[];
}
