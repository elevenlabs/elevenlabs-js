import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { bytedanceSeedance25RequestAspectRatio } from '../../api/types/BytedanceSeedance25RequestAspectRatio';

export const BytedanceSeedance25RequestAspectRatio: core.serialization.Schema<
  BytedanceSeedance25RequestAspectRatio.Raw,
  ElevenLabs.BytedanceSeedance25RequestAspectRatio
> = bytedanceSeedance25RequestAspectRatio;

export declare namespace BytedanceSeedance25RequestAspectRatio {
  export type Raw = 'auto' | '21:9' | '16:9' | '4:3' | '1:1' | '3:4' | '9:16';
}
