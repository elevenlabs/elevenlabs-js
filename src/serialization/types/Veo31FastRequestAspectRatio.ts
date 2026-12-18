import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { veo31FastRequestAspectRatio } from '../../api/types/Veo31FastRequestAspectRatio';

export const Veo31FastRequestAspectRatio: core.serialization.Schema<
  Veo31FastRequestAspectRatio.Raw,
  ElevenLabs.Veo31FastRequestAspectRatio
> = veo31FastRequestAspectRatio;

export declare namespace Veo31FastRequestAspectRatio {
  export type Raw = '16:9' | '9:16';
}
