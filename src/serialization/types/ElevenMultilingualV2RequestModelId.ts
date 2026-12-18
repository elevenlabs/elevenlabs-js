import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { elevenMultilingualV2RequestModelId } from '../../api/types/ElevenMultilingualV2RequestModelId';

export const ElevenMultilingualV2RequestModelId: core.serialization.Schema<
  ElevenMultilingualV2RequestModelId.Raw,
  ElevenLabs.ElevenMultilingualV2RequestModelId
> = elevenMultilingualV2RequestModelId;

export declare namespace ElevenMultilingualV2RequestModelId {
  export type Raw = 'eleven_multilingual_v2';
}
