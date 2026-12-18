import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { turnEagerness } from '../../api/types/TurnEagerness';

export const TurnEagerness: core.serialization.Schema<TurnEagerness.Raw, ElevenLabs.TurnEagerness> =
  turnEagerness;

export declare namespace TurnEagerness {
  export type Raw = 'patient' | 'normal' | 'eager';
}
