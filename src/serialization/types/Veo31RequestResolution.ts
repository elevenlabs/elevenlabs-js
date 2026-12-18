import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { veo31RequestResolution } from '../../api/types/Veo31RequestResolution';

export const Veo31RequestResolution: core.serialization.Schema<
  Veo31RequestResolution.Raw,
  ElevenLabs.Veo31RequestResolution
> = veo31RequestResolution;

export declare namespace Veo31RequestResolution {
  export type Raw = '720p' | '1080p' | '4K';
}
