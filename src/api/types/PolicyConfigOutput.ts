import * as core from '../../core';
import { RetryPolicy, retryPolicy } from './RetryPolicy';
import { CallingPeriod, callingPeriod } from './CallingPeriod';
import { DateOverride, dateOverride } from './DateOverride';
import { DataCollectionConfig, dataCollectionConfig } from './DataCollectionConfig';
import { FollowupContextPolicy, followupContextPolicy } from './FollowupContextPolicy';

export interface PolicyConfigOutput {
  /** IANA timezone the calling periods are read in. */
  timezone?: string;
  retry?: RetryPolicy;
  /** The weekly windows calls may be placed in. */
  callingPeriods?: CallingPeriod[];
  /** Local dates in `timezone` whose calling windows replace `calling_periods`. Date ranges may not overlap. */
  dateOverrides?: DateOverride[];
  /** The agent's data collection items that steer follow-up calls. Each defaults
to the built-in item for its purpose; `null` turns it off. */
  dataCollection?: DataCollectionConfig;
  /** Which `campaign__` dynamic variables follow-up calls get. */
  followupContext?: FollowupContextPolicy;
}
/**
 * zurg schema for the PolicyConfigOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const policyConfigOutput: core.serialization.Schema<any, PolicyConfigOutput> =
  core.serialization.object({
    timezone: core.serialization.string().optional(),
    retry: core.serialization.lazy(() => retryPolicy).optional(),
    callingPeriods: core.serialization.property(
      'calling_periods',
      core.serialization.list(core.serialization.lazy(() => callingPeriod)).optional(),
    ),
    dateOverrides: core.serialization.property(
      'date_overrides',
      core.serialization.list(core.serialization.lazy(() => dateOverride)).optional(),
    ),
    dataCollection: core.serialization.property(
      'data_collection',
      core.serialization.lazy(() => dataCollectionConfig).optional(),
    ),
    followupContext: core.serialization.property(
      'followup_context',
      core.serialization.lazy(() => followupContextPolicy).optional(),
    ),
  });
export const policyConfigOutputResponse = policyConfigOutput;
export const policyConfigOutputRequest = policyConfigOutput;
