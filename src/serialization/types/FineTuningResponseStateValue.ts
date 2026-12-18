import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { fineTuningResponseStateValue } from '../../api/types/FineTuningResponseStateValue';

export const FineTuningResponseStateValue: core.serialization.Schema<
  FineTuningResponseStateValue.Raw,
  ElevenLabs.FineTuningResponseStateValue
> = fineTuningResponseStateValue;

export declare namespace FineTuningResponseStateValue {
  export type Raw = 'not_started' | 'queued' | 'fine_tuning' | 'fine_tuned' | 'failed' | 'delayed';
}
