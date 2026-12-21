import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { callingPeriodRequest, callingPeriodResponse } from '../../api/types/CallingPeriod';
import type { CallingIntervalPolicy } from './CallingIntervalPolicy';

export const CallingPeriod: core.serialization.Schema<CallingPeriod.Raw, ElevenLabs.CallingPeriod> =
  callingPeriodResponse;

export declare namespace CallingPeriod {
  export interface Raw {
    weekdays: number[];
    intervals: CallingIntervalPolicy.Raw[];
  }
}
