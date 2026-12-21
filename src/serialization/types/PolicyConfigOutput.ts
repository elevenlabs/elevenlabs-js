import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  policyConfigOutputRequest,
  policyConfigOutputResponse,
} from '../../api/types/PolicyConfigOutput';
import type { CallingPeriod } from './CallingPeriod';
import type { DataCollectionConfig } from './DataCollectionConfig';
import type { DateOverride } from './DateOverride';
import type { FollowupContextPolicy } from './FollowupContextPolicy';
import type { RetryPolicy } from './RetryPolicy';

export const PolicyConfigOutput: core.serialization.Schema<
  PolicyConfigOutput.Raw,
  ElevenLabs.PolicyConfigOutput
> = policyConfigOutputResponse;

export declare namespace PolicyConfigOutput {
  export interface Raw {
    timezone?: string | null;
    retry?: RetryPolicy.Raw | null;
    calling_periods?: CallingPeriod.Raw[] | null;
    date_overrides?: DateOverride.Raw[] | null;
    data_collection?: DataCollectionConfig.Raw | null;
    followup_context?: FollowupContextPolicy.Raw | null;
  }
}
