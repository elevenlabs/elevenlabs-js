import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { elevenV3RequestModelId } from '../../api/types/ElevenV3RequestModelId';

export const ElevenV3RequestModelId: core.serialization.Schema<
  ElevenV3RequestModelId.Raw,
  ElevenLabs.ElevenV3RequestModelId
> = elevenV3RequestModelId;

export declare namespace ElevenV3RequestModelId {
  export type Raw = 'eleven_v3';
}
