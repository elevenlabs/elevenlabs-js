import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { bytedanceSeedance2MiniRequestAspectRatio } from '../../api/types/BytedanceSeedance2MiniRequestAspectRatio';

export const BytedanceSeedance2MiniRequestAspectRatio: core.serialization.Schema<
  BytedanceSeedance2MiniRequestAspectRatio.Raw,
  ElevenLabs.BytedanceSeedance2MiniRequestAspectRatio
> = bytedanceSeedance2MiniRequestAspectRatio;

export declare namespace BytedanceSeedance2MiniRequestAspectRatio {
  export type Raw = 'auto' | '21:9' | '16:9' | '4:3' | '1:1' | '3:4' | '9:16';
}
