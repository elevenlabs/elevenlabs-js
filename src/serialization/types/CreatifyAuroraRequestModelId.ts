import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { creatifyAuroraRequestModelId } from '../../api/types/CreatifyAuroraRequestModelId';

export const CreatifyAuroraRequestModelId: core.serialization.Schema<
  CreatifyAuroraRequestModelId.Raw,
  ElevenLabs.CreatifyAuroraRequestModelId
> = creatifyAuroraRequestModelId;

export declare namespace CreatifyAuroraRequestModelId {
  export type Raw = 'creatify-aurora';
}
