import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { veo31FastRequestResolution } from '../../api/types/Veo31FastRequestResolution';

export const Veo31FastRequestResolution: core.serialization.Schema<
  Veo31FastRequestResolution.Raw,
  ElevenLabs.Veo31FastRequestResolution
> = veo31FastRequestResolution;

export declare namespace Veo31FastRequestResolution {
  export type Raw = '720p' | '1080p' | '4K';
}
