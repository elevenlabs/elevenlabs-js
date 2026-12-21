import * as core from '../../core';
import { RetryPolicy, retryPolicy } from './RetryPolicy';
import { CallingPeriod, callingPeriod } from './CallingPeriod';
import { DateOverride, dateOverride } from './DateOverride';
import { DataCollectionConfig, dataCollectionConfig } from './DataCollectionConfig';
import { FollowupContextPolicy, followupContextPolicy } from './FollowupContextPolicy';

/**
 * Each section set here replaces the whole matching section of the policy.
 */
export interface AgentPolicyOverrideOutput {
  timezone?: string;
  retry?: RetryPolicy;
  callingPeriods?: CallingPeriod[];
  /** Replaces the inherited date overrides; unset inherits them and an empty list clears them. */
  dateOverrides?: DateOverride[];
  dataCollection?: DataCollectionConfig;
  followupContext?: FollowupContextPolicy;
}
/**
 * zurg schema for the AgentPolicyOverrideOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentPolicyOverrideOutput: core.serialization.Schema<any, AgentPolicyOverrideOutput> =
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
export const agentPolicyOverrideOutputResponse = agentPolicyOverrideOutput;
export const agentPolicyOverrideOutputRequest = agentPolicyOverrideOutput;
