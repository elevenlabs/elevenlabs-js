import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { speechHistoryItemResponseSource } from '../../api/types/SpeechHistoryItemResponseSource';

export const SpeechHistoryItemResponseSource: core.serialization.Schema<
  SpeechHistoryItemResponseSource.Raw,
  ElevenLabs.SpeechHistoryItemResponseSource
> = speechHistoryItemResponseSource;

export declare namespace SpeechHistoryItemResponseSource {
  export type Raw =
    | 'TTS'
    | 'STS'
    | 'Projects'
    | 'PD'
    | 'AN'
    | 'Dubbing'
    | 'PlayAPI'
    | 'ConvAI'
    | 'VoiceGeneration'
    | 'InVPC'
    | 'Flows'
    | 'VoicePreview';
}
