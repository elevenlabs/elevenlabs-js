import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { translationRealtimeTtsModelId } from '../../../../api/resources/v1TranslationRealtime/types/TranslationRealtimeTtsModelId';

export const TranslationRealtimeTtsModelId: core.serialization.Schema<
  TranslationRealtimeTtsModelId.Raw,
  ElevenLabs.translation.TranslationRealtimeTtsModelId
> = translationRealtimeTtsModelId;

export declare namespace TranslationRealtimeTtsModelId {
  export type Raw = 'eleven_flash_v2_5' | 'eleven_v3' | 'eleven_v4_turbo';
}
