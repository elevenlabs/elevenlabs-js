import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  callingPeriodPolicyRequest,
  callingPeriodPolicyResponse,
} from '../../api/types/CallingPeriodPolicy';
import type { CallingIntervalPolicy } from './CallingIntervalPolicy';

export const CallingPeriodPolicy: core.serialization.Schema<
  CallingPeriodPolicy.Raw,
  ElevenLabs.CallingPeriodPolicy
> = callingPeriodPolicyResponse;

export declare namespace CallingPeriodPolicy {
  export interface Raw {
    weekdays: number[];
    intervals: CallingIntervalPolicy.Raw[];
  }
}
