import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { workingHoursRequest, workingHoursResponse } from '../../api/types/WorkingHours';
import type { TimeRangeModel } from './TimeRangeModel';

export const WorkingHours: core.serialization.Schema<WorkingHours.Raw, ElevenLabs.WorkingHours> =
  workingHoursResponse;

export declare namespace WorkingHours {
  export interface Raw {
    hours?: Record<string, TimeRangeModel.Raw[]> | null;
    timezone?: string | null;
  }
}
