import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { conversationInitiationMetadataConversationInitiationMetadataEventUserInputAudioFormat } from '../../api/types/ConversationInitiationMetadataConversationInitiationMetadataEventUserInputAudioFormat';

export const ConversationInitiationMetadataConversationInitiationMetadataEventUserInputAudioFormat: core.serialization.Schema<
  ConversationInitiationMetadataConversationInitiationMetadataEventUserInputAudioFormat.Raw,
  ElevenLabs.ConversationInitiationMetadataConversationInitiationMetadataEventUserInputAudioFormat
> = conversationInitiationMetadataConversationInitiationMetadataEventUserInputAudioFormat;

export declare namespace ConversationInitiationMetadataConversationInitiationMetadataEventUserInputAudioFormat {
  export type Raw =
    | 'pcm_8000'
    | 'pcm_16000'
    | 'pcm_22050'
    | 'pcm_24000'
    | 'pcm_44100'
    | 'pcm_48000'
    | 'ulaw_8000';
}
