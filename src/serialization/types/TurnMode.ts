import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { turnMode } from '../../api/types/TurnMode';

export const TurnMode: core.serialization.Schema<TurnMode.Raw, ElevenLabs.TurnMode> = turnMode;

export declare namespace TurnMode {
  export type Raw = 'silence' | 'turn';
}
