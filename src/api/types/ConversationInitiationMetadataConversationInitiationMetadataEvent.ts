import * as core from '../../core';
import {
  ConversationInitiationMetadataConversationInitiationMetadataEventAgentOutputAudioFormat,
  conversationInitiationMetadataConversationInitiationMetadataEventAgentOutputAudioFormat,
} from './ConversationInitiationMetadataConversationInitiationMetadataEventAgentOutputAudioFormat';
import {
  ConversationInitiationMetadataConversationInitiationMetadataEventUserInputAudioFormat,
  conversationInitiationMetadataConversationInitiationMetadataEventUserInputAudioFormat,
} from './ConversationInitiationMetadataConversationInitiationMetadataEventUserInputAudioFormat';

export interface ConversationInitiationMetadataConversationInitiationMetadataEvent {
  conversationId: string;
  /** Audio format specification for agent's speech output. */
  agentOutputAudioFormat: ConversationInitiationMetadataConversationInitiationMetadataEventAgentOutputAudioFormat;
  /** Audio format specification for user's speech input. */
  userInputAudioFormat: ConversationInitiationMetadataConversationInitiationMetadataEventUserInputAudioFormat;
}
/**
 * zurg schema for the ConversationInitiationMetadataConversationInitiationMetadataEvent model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationInitiationMetadataConversationInitiationMetadataEvent: core.serialization.Schema<
  any,
  ConversationInitiationMetadataConversationInitiationMetadataEvent
> = core.serialization.object({
  conversationId: core.serialization.property('conversation_id', core.serialization.string()),
  agentOutputAudioFormat: core.serialization.property(
    'agent_output_audio_format',
    core.serialization.lazy(
      () => conversationInitiationMetadataConversationInitiationMetadataEventAgentOutputAudioFormat,
    ),
  ),
  userInputAudioFormat: core.serialization.property(
    'user_input_audio_format',
    core.serialization.lazy(
      () => conversationInitiationMetadataConversationInitiationMetadataEventUserInputAudioFormat,
    ),
  ),
});
export const conversationInitiationMetadataConversationInitiationMetadataEventResponse =
  conversationInitiationMetadataConversationInitiationMetadataEvent;
export const conversationInitiationMetadataConversationInitiationMetadataEventRequest =
  conversationInitiationMetadataConversationInitiationMetadataEvent;
