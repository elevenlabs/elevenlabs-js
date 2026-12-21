import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { bytedanceSeedance2FastRequestResolution } from '../../api/types/BytedanceSeedance2FastRequestResolution';

export const BytedanceSeedance2FastRequestResolution: core.serialization.Schema<
  BytedanceSeedance2FastRequestResolution.Raw,
  ElevenLabs.BytedanceSeedance2FastRequestResolution
> = bytedanceSeedance2FastRequestResolution;

export declare namespace BytedanceSeedance2FastRequestResolution {
  export type Raw = '480p' | '720p';
}
