import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { metronomeUsageColumnFilterOperation } from '../../api/types/MetronomeUsageColumnFilterOperation';

export const MetronomeUsageColumnFilterOperation: core.serialization.Schema<
  MetronomeUsageColumnFilterOperation.Raw,
  ElevenLabs.MetronomeUsageColumnFilterOperation
> = metronomeUsageColumnFilterOperation;

export declare namespace MetronomeUsageColumnFilterOperation {
  export type Raw = 'eq' | 'in' | 'neq' | 'not_in';
}
