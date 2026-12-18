import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { timeRangeModelRequest, timeRangeModelResponse } from '../../api/types/TimeRangeModel';

export const TimeRangeModel: core.serialization.Schema<
  TimeRangeModel.Raw,
  ElevenLabs.TimeRangeModel
> = timeRangeModelResponse;

export declare namespace TimeRangeModel {
  export interface Raw {
    start_hour: number;
    start_minute: number;
    end_hour: number;
    end_minute: number;
  }
}
