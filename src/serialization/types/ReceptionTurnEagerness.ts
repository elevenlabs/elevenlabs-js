import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { receptionTurnEagerness } from '../../api/types/ReceptionTurnEagerness';

export const ReceptionTurnEagerness: core.serialization.Schema<
  ReceptionTurnEagerness.Raw,
  ElevenLabs.ReceptionTurnEagerness
> = receptionTurnEagerness;

export declare namespace ReceptionTurnEagerness {
  export type Raw = 'patient' | 'normal' | 'eager';
}
