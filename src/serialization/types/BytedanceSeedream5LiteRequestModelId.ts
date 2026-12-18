import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { bytedanceSeedream5LiteRequestModelId } from '../../api/types/BytedanceSeedream5LiteRequestModelId';

export const BytedanceSeedream5LiteRequestModelId: core.serialization.Schema<
  BytedanceSeedream5LiteRequestModelId.Raw,
  ElevenLabs.BytedanceSeedream5LiteRequestModelId
> = bytedanceSeedream5LiteRequestModelId;

export declare namespace BytedanceSeedream5LiteRequestModelId {
  export type Raw = 'bytedance-seedream-5-lite';
}
