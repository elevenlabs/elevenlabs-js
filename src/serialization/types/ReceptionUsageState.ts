import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { receptionUsageState } from '../../api/types/ReceptionUsageState';

export const ReceptionUsageState: core.serialization.Schema<
  ReceptionUsageState.Raw,
  ElevenLabs.ReceptionUsageState
> = receptionUsageState;

export declare namespace ReceptionUsageState {
  export type Raw = 'within_allowance' | 'overage' | 'stopped';
}
