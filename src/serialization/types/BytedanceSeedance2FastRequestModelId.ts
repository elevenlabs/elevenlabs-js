import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { bytedanceSeedance2FastRequestModelId } from '../../api/types/BytedanceSeedance2FastRequestModelId';

export const BytedanceSeedance2FastRequestModelId: core.serialization.Schema<
  BytedanceSeedance2FastRequestModelId.Raw,
  ElevenLabs.BytedanceSeedance2FastRequestModelId
> = bytedanceSeedance2FastRequestModelId;

export declare namespace BytedanceSeedance2FastRequestModelId {
  export type Raw = 'bytedance-seedance-v2-fast';
}
