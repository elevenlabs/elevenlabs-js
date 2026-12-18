import * as core from '../../core';
import { RetryPolicy, retryPolicy } from './RetryPolicy';
import { CallingPeriodPolicy, callingPeriodPolicy } from './CallingPeriodPolicy';
import { DateOverridePolicy, dateOverridePolicy } from './DateOverridePolicy';
import { DataCollectionPolicy, dataCollectionPolicy } from './DataCollectionPolicy';
import { FollowupContextPolicy, followupContextPolicy } from './FollowupContextPolicy';

/**
 * The policy the campaign took when it was created, laid out like a submitted `policy`.
 */
export interface CampaignPolicySnapshot {
  timezone: string;
  retry: RetryPolicy;
  callingPeriods: CallingPeriodPolicy[];
  dateOverrides?: DateOverridePolicy[];
  dataCollection: DataCollectionPolicy;
  /** Which `campaign__` dynamic variables follow-up calls get. */
  followupContext: FollowupContextPolicy;
}
/**
 * zurg schema for the CampaignPolicySnapshot model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const campaignPolicySnapshot: core.serialization.Schema<any, CampaignPolicySnapshot> =
  core.serialization.object({
    timezone: core.serialization.string(),
    retry: core.serialization.lazy(() => retryPolicy),
    callingPeriods: core.serialization.property(
      'calling_periods',
      core.serialization.list(core.serialization.lazy(() => callingPeriodPolicy)),
    ),
    dateOverrides: core.serialization.property(
      'date_overrides',
      core.serialization.list(core.serialization.lazy(() => dateOverridePolicy)).optional(),
    ),
    dataCollection: core.serialization.property(
      'data_collection',
      core.serialization.lazy(() => dataCollectionPolicy),
    ),
    followupContext: core.serialization.property(
      'followup_context',
      core.serialization.lazy(() => followupContextPolicy),
    ),
  });
export const campaignPolicySnapshotResponse = campaignPolicySnapshot;
export const campaignPolicySnapshotRequest = campaignPolicySnapshot;
