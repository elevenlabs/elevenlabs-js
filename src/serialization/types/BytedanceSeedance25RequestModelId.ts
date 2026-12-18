import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { bytedanceSeedance25RequestModelId } from '../../api/types/BytedanceSeedance25RequestModelId';

export const BytedanceSeedance25RequestModelId: core.serialization.Schema<
  BytedanceSeedance25RequestModelId.Raw,
  ElevenLabs.BytedanceSeedance25RequestModelId
> = bytedanceSeedance25RequestModelId;

export declare namespace BytedanceSeedance25RequestModelId {
  export type Raw = 'bytedance-seedance-v2.5';
}
