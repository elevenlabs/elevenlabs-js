import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { bytedanceSeedance25RequestResolution } from '../../api/types/BytedanceSeedance25RequestResolution';

export const BytedanceSeedance25RequestResolution: core.serialization.Schema<
  BytedanceSeedance25RequestResolution.Raw,
  ElevenLabs.BytedanceSeedance25RequestResolution
> = bytedanceSeedance25RequestResolution;

export declare namespace BytedanceSeedance25RequestResolution {
  export type Raw = '480p' | '720p' | '1080p' | '4k';
}
