import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { veo31RequestAspectRatio } from '../../api/types/Veo31RequestAspectRatio';

export const Veo31RequestAspectRatio: core.serialization.Schema<
  Veo31RequestAspectRatio.Raw,
  ElevenLabs.Veo31RequestAspectRatio
> = veo31RequestAspectRatio;

export declare namespace Veo31RequestAspectRatio {
  export type Raw = '16:9' | '9:16';
}
