import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dateOverridePolicyRequest,
  dateOverridePolicyResponse,
} from '../../api/types/DateOverridePolicy';
import type { CallingIntervalPolicy } from './CallingIntervalPolicy';

export const DateOverridePolicy: core.serialization.Schema<
  DateOverridePolicy.Raw,
  ElevenLabs.DateOverridePolicy
> = dateOverridePolicyResponse;

export declare namespace DateOverridePolicy {
  export interface Raw {
    start_date: string;
    end_date: string;
    intervals?: CallingIntervalPolicy.Raw[] | null;
    name?: string | null;
  }
}
