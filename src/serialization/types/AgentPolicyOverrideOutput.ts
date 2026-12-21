import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentPolicyOverrideOutputRequest,
  agentPolicyOverrideOutputResponse,
} from '../../api/types/AgentPolicyOverrideOutput';
import type { CallingPeriod } from './CallingPeriod';
import type { DataCollectionConfig } from './DataCollectionConfig';
import type { DateOverride } from './DateOverride';
import type { FollowupContextPolicy } from './FollowupContextPolicy';
import type { RetryPolicy } from './RetryPolicy';

export const AgentPolicyOverrideOutput: core.serialization.Schema<
  AgentPolicyOverrideOutput.Raw,
  ElevenLabs.AgentPolicyOverrideOutput
> = agentPolicyOverrideOutputResponse;

export declare namespace AgentPolicyOverrideOutput {
  export interface Raw {
    timezone?: string | null;
    retry?: RetryPolicy.Raw | null;
    calling_periods?: CallingPeriod.Raw[] | null;
    date_overrides?: DateOverride.Raw[] | null;
    data_collection?: DataCollectionConfig.Raw | null;
    followup_context?: FollowupContextPolicy.Raw | null;
  }
}
