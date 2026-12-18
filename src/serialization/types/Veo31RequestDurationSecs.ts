import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { veo31RequestDurationSecs } from '../../api/types/Veo31RequestDurationSecs';

export const Veo31RequestDurationSecs: core.serialization.Schema<
  Veo31RequestDurationSecs.Raw,
  ElevenLabs.Veo31RequestDurationSecs
> = veo31RequestDurationSecs;

export declare namespace Veo31RequestDurationSecs {
  export type Raw = 4 | 6 | 8;
}
