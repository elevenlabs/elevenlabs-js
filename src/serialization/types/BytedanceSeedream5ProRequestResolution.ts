import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { bytedanceSeedream5ProRequestResolution } from '../../api/types/BytedanceSeedream5ProRequestResolution';

export const BytedanceSeedream5ProRequestResolution: core.serialization.Schema<
  BytedanceSeedream5ProRequestResolution.Raw,
  ElevenLabs.BytedanceSeedream5ProRequestResolution
> = bytedanceSeedream5ProRequestResolution;

export declare namespace BytedanceSeedream5ProRequestResolution {
  export type Raw = '1K' | '2K';
}
