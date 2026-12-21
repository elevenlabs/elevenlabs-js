import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { timeRangeRequest, timeRangeResponse } from '../../api/types/TimeRange';

export const TimeRange: core.serialization.Schema<TimeRange.Raw, ElevenLabs.TimeRange> =
  timeRangeResponse;

export declare namespace TimeRange {
  export interface Raw {
    start_ms: number;
    end_ms: number;
  }
}
