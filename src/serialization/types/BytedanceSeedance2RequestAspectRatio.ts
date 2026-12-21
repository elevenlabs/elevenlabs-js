import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { bytedanceSeedance2RequestAspectRatio } from '../../api/types/BytedanceSeedance2RequestAspectRatio';

export const BytedanceSeedance2RequestAspectRatio: core.serialization.Schema<
  BytedanceSeedance2RequestAspectRatio.Raw,
  ElevenLabs.BytedanceSeedance2RequestAspectRatio
> = bytedanceSeedance2RequestAspectRatio;

export declare namespace BytedanceSeedance2RequestAspectRatio {
  export type Raw = 'auto' | '21:9' | '16:9' | '4:3' | '1:1' | '3:4' | '9:16';
}
