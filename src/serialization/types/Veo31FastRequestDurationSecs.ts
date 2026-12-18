import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { veo31FastRequestDurationSecs } from '../../api/types/Veo31FastRequestDurationSecs';

export const Veo31FastRequestDurationSecs: core.serialization.Schema<
  Veo31FastRequestDurationSecs.Raw,
  ElevenLabs.Veo31FastRequestDurationSecs
> = veo31FastRequestDurationSecs;

export declare namespace Veo31FastRequestDurationSecs {
  export type Raw = 4 | 6 | 8;
}
