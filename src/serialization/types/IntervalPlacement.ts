import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { intervalPlacement } from '../../api/types/IntervalPlacement';

export const IntervalPlacement: core.serialization.Schema<
  IntervalPlacement.Raw,
  ElevenLabs.IntervalPlacement
> = intervalPlacement;

export declare namespace IntervalPlacement {
  export type Raw = 'start' | 'random' | 'rotate';
}
