import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  campaignPolicySnapshotRequest,
  campaignPolicySnapshotResponse,
} from '../../api/types/CampaignPolicySnapshot';
import type { CallingPeriodPolicy } from './CallingPeriodPolicy';
import type { DataCollectionPolicy } from './DataCollectionPolicy';
import type { DateOverridePolicy } from './DateOverridePolicy';
import type { FollowupContextPolicy } from './FollowupContextPolicy';
import type { RetryPolicy } from './RetryPolicy';

export const CampaignPolicySnapshot: core.serialization.Schema<
  CampaignPolicySnapshot.Raw,
  ElevenLabs.CampaignPolicySnapshot
> = campaignPolicySnapshotResponse;

export declare namespace CampaignPolicySnapshot {
  export interface Raw {
    timezone: string;
    retry: RetryPolicy.Raw;
    calling_periods: CallingPeriodPolicy.Raw[];
    date_overrides?: DateOverridePolicy.Raw[] | null;
    data_collection: DataCollectionPolicy.Raw;
    followup_context: FollowupContextPolicy.Raw;
  }
}
