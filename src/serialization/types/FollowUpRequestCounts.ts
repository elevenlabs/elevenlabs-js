import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  followUpRequestCountsRequest,
  followUpRequestCountsResponse,
} from '../../api/types/FollowUpRequestCounts';

export const FollowUpRequestCounts: core.serialization.Schema<
  FollowUpRequestCounts.Raw,
  ElevenLabs.FollowUpRequestCounts
> = followUpRequestCountsResponse;

export declare namespace FollowUpRequestCounts {
  export interface Raw {
    requested: number;
    requested_by_disposition: Record<string, number>;
    distinct_leads: number;
  }
}
