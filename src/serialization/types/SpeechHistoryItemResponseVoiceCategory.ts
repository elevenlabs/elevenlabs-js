import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { speechHistoryItemResponseVoiceCategory } from '../../api/types/SpeechHistoryItemResponseVoiceCategory';

export const SpeechHistoryItemResponseVoiceCategory: core.serialization.Schema<
  SpeechHistoryItemResponseVoiceCategory.Raw,
  ElevenLabs.SpeechHistoryItemResponseVoiceCategory
> = speechHistoryItemResponseVoiceCategory;

export declare namespace SpeechHistoryItemResponseVoiceCategory {
  export type Raw = 'premade' | 'cloned' | 'generated' | 'professional';
}
