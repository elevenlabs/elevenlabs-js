import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { bytedanceSeedance2RequestResolution } from '../../api/types/BytedanceSeedance2RequestResolution';

export const BytedanceSeedance2RequestResolution: core.serialization.Schema<
  BytedanceSeedance2RequestResolution.Raw,
  ElevenLabs.BytedanceSeedance2RequestResolution
> = bytedanceSeedance2RequestResolution;

export declare namespace BytedanceSeedance2RequestResolution {
  export type Raw = '480p' | '720p' | '1080p' | '4k';
}
