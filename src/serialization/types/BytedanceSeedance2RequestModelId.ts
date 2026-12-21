import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { bytedanceSeedance2RequestModelId } from '../../api/types/BytedanceSeedance2RequestModelId';

export const BytedanceSeedance2RequestModelId: core.serialization.Schema<
  BytedanceSeedance2RequestModelId.Raw,
  ElevenLabs.BytedanceSeedance2RequestModelId
> = bytedanceSeedance2RequestModelId;

export declare namespace BytedanceSeedance2RequestModelId {
  export type Raw = 'bytedance-seedance-v2';
}
