import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { bytedanceSeedance2MiniRequestResolution } from '../../api/types/BytedanceSeedance2MiniRequestResolution';

export const BytedanceSeedance2MiniRequestResolution: core.serialization.Schema<
  BytedanceSeedance2MiniRequestResolution.Raw,
  ElevenLabs.BytedanceSeedance2MiniRequestResolution
> = bytedanceSeedance2MiniRequestResolution;

export declare namespace BytedanceSeedance2MiniRequestResolution {
  export type Raw = '480p' | '720p';
}
