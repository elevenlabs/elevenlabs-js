import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { bytedanceSeedance2FastRequestAspectRatio } from '../../api/types/BytedanceSeedance2FastRequestAspectRatio';

export const BytedanceSeedance2FastRequestAspectRatio: core.serialization.Schema<
  BytedanceSeedance2FastRequestAspectRatio.Raw,
  ElevenLabs.BytedanceSeedance2FastRequestAspectRatio
> = bytedanceSeedance2FastRequestAspectRatio;

export declare namespace BytedanceSeedance2FastRequestAspectRatio {
  export type Raw = 'auto' | '21:9' | '16:9' | '4:3' | '1:1' | '3:4' | '9:16';
}
