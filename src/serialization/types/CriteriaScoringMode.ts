import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { criteriaScoringMode } from '../../api/types/CriteriaScoringMode';

export const CriteriaScoringMode: core.serialization.Schema<
  CriteriaScoringMode.Raw,
  ElevenLabs.CriteriaScoringMode
> = criteriaScoringMode;

export declare namespace CriteriaScoringMode {
  export type Raw = 'binary' | 'numeric_uniform';
}
