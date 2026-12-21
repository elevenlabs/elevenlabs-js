import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { bytedanceSeedream5ProRequestModelId } from '../../api/types/BytedanceSeedream5ProRequestModelId';

export const BytedanceSeedream5ProRequestModelId: core.serialization.Schema<
  BytedanceSeedream5ProRequestModelId.Raw,
  ElevenLabs.BytedanceSeedream5ProRequestModelId
> = bytedanceSeedream5ProRequestModelId;

export declare namespace BytedanceSeedream5ProRequestModelId {
  export type Raw = 'bytedance-seedream-5-pro';
}
