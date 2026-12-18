import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  policyConfigInputRequest,
  policyConfigInputResponse,
} from '../../api/types/PolicyConfigInput';
import type { CallingPeriod } from './CallingPeriod';
import type { DataCollectionConfig } from './DataCollectionConfig';
import type { DateOverride } from './DateOverride';
import type { FollowupContextPolicy } from './FollowupContextPolicy';
import type { RetryPolicy } from './RetryPolicy';

export const PolicyConfigInput: core.serialization.Schema<
  PolicyConfigInput.Raw,
  ElevenLabs.PolicyConfigInput
> = policyConfigInputResponse;

export declare namespace PolicyConfigInput {
  export interface Raw {
    timezone?: string | null;
    retry?: RetryPolicy.Raw | null;
    calling_periods?: CallingPeriod.Raw[] | null;
    date_overrides?: DateOverride.Raw[] | null;
    data_collection?: DataCollectionConfig.Raw | null;
    followup_context?: FollowupContextPolicy.Raw | null;
  }
}
