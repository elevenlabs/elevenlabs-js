import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { conversationInitiationMetadataConversationInitiationMetadataEventAgentOutputAudioFormat } from '../../api/types/ConversationInitiationMetadataConversationInitiationMetadataEventAgentOutputAudioFormat';

export const ConversationInitiationMetadataConversationInitiationMetadataEventAgentOutputAudioFormat: core.serialization.Schema<
  ConversationInitiationMetadataConversationInitiationMetadataEventAgentOutputAudioFormat.Raw,
  ElevenLabs.ConversationInitiationMetadataConversationInitiationMetadataEventAgentOutputAudioFormat
> = conversationInitiationMetadataConversationInitiationMetadataEventAgentOutputAudioFormat;

export declare namespace ConversationInitiationMetadataConversationInitiationMetadataEventAgentOutputAudioFormat {
  export type Raw =
    | 'pcm_8000'
    | 'pcm_16000'
    | 'pcm_22050'
    | 'pcm_24000'
    | 'pcm_44100'
    | 'pcm_48000'
    | 'ulaw_8000';
}
