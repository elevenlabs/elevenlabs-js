import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { bytedanceSeedream5ProRequestAspectRatio } from '../../api/types/BytedanceSeedream5ProRequestAspectRatio';

export const BytedanceSeedream5ProRequestAspectRatio: core.serialization.Schema<
  BytedanceSeedream5ProRequestAspectRatio.Raw,
  ElevenLabs.BytedanceSeedream5ProRequestAspectRatio
> = bytedanceSeedream5ProRequestAspectRatio;

export declare namespace BytedanceSeedream5ProRequestAspectRatio {
  export type Raw = 'auto' | '1:1' | '3:4' | '16:9' | '4:3' | '9:16';
}
