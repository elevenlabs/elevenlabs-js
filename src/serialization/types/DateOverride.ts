import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { dateOverrideRequest, dateOverrideResponse } from '../../api/types/DateOverride';
import type { CallingIntervalPolicy } from './CallingIntervalPolicy';

export const DateOverride: core.serialization.Schema<DateOverride.Raw, ElevenLabs.DateOverride> =
  dateOverrideResponse;

export declare namespace DateOverride {
  export interface Raw {
    start_date: string;
    end_date: string;
    intervals?: CallingIntervalPolicy.Raw[] | null;
    name?: string | null;
  }
}
