import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { bytedanceSeedream5LiteRequestAspectRatio } from '../../api/types/BytedanceSeedream5LiteRequestAspectRatio';

export const BytedanceSeedream5LiteRequestAspectRatio: core.serialization.Schema<
  BytedanceSeedream5LiteRequestAspectRatio.Raw,
  ElevenLabs.BytedanceSeedream5LiteRequestAspectRatio
> = bytedanceSeedream5LiteRequestAspectRatio;

export declare namespace BytedanceSeedream5LiteRequestAspectRatio {
  export type Raw = 'auto' | '1:1' | '3:4' | '16:9' | '4:3' | '9:16';
}
