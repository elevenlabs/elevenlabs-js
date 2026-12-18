import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { bytedanceSeedance2MiniRequestModelId } from '../../api/types/BytedanceSeedance2MiniRequestModelId';

export const BytedanceSeedance2MiniRequestModelId: core.serialization.Schema<
  BytedanceSeedance2MiniRequestModelId.Raw,
  ElevenLabs.BytedanceSeedance2MiniRequestModelId
> = bytedanceSeedance2MiniRequestModelId;

export declare namespace BytedanceSeedance2MiniRequestModelId {
  export type Raw = 'bytedance-seedance-v2-mini';
}
