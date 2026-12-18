import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationInitiationMetadataConversationInitiationMetadataEventRequest,
  conversationInitiationMetadataConversationInitiationMetadataEventResponse,
} from '../../api/types/ConversationInitiationMetadataConversationInitiationMetadataEvent';
import type { ConversationInitiationMetadataConversationInitiationMetadataEventAgentOutputAudioFormat } from './ConversationInitiationMetadataConversationInitiationMetadataEventAgentOutputAudioFormat';
import type { ConversationInitiationMetadataConversationInitiationMetadataEventUserInputAudioFormat } from './ConversationInitiationMetadataConversationInitiationMetadataEventUserInputAudioFormat';

export const ConversationInitiationMetadataConversationInitiationMetadataEvent: core.serialization.Schema<
  ConversationInitiationMetadataConversationInitiationMetadataEvent.Raw,
  ElevenLabs.ConversationInitiationMetadataConversationInitiationMetadataEvent
> = conversationInitiationMetadataConversationInitiationMetadataEventResponse;

export declare namespace ConversationInitiationMetadataConversationInitiationMetadataEvent {
  export interface Raw {
    conversation_id: string;
    agent_output_audio_format: ConversationInitiationMetadataConversationInitiationMetadataEventAgentOutputAudioFormat.Raw;
    user_input_audio_format: ConversationInitiationMetadataConversationInitiationMetadataEventUserInputAudioFormat.Raw;
  }
}
