import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { elevenFlashV25RequestModelId } from '../../api/types/ElevenFlashV25RequestModelId';

export const ElevenFlashV25RequestModelId: core.serialization.Schema<
  ElevenFlashV25RequestModelId.Raw,
  ElevenLabs.ElevenFlashV25RequestModelId
> = elevenFlashV25RequestModelId;

export declare namespace ElevenFlashV25RequestModelId {
  export type Raw = 'eleven_flash_v2_5';
}
