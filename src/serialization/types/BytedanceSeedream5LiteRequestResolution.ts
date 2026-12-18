import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { bytedanceSeedream5LiteRequestResolution } from '../../api/types/BytedanceSeedream5LiteRequestResolution';

export const BytedanceSeedream5LiteRequestResolution: core.serialization.Schema<
  BytedanceSeedream5LiteRequestResolution.Raw,
  ElevenLabs.BytedanceSeedream5LiteRequestResolution
> = bytedanceSeedream5LiteRequestResolution;

export declare namespace BytedanceSeedream5LiteRequestResolution {
  export type Raw = '2K' | '3K';
}
