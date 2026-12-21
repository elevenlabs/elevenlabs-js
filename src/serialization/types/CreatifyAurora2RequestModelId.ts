import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { creatifyAurora2RequestModelId } from '../../api/types/CreatifyAurora2RequestModelId';

export const CreatifyAurora2RequestModelId: core.serialization.Schema<
  CreatifyAurora2RequestModelId.Raw,
  ElevenLabs.CreatifyAurora2RequestModelId
> = creatifyAurora2RequestModelId;

export declare namespace CreatifyAurora2RequestModelId {
  export type Raw = 'creatify-aurora-2';
}
