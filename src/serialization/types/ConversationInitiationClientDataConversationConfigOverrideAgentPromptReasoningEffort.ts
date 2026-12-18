import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { conversationInitiationClientDataConversationConfigOverrideAgentPromptReasoningEffort } from '../../api/types/ConversationInitiationClientDataConversationConfigOverrideAgentPromptReasoningEffort';

export const ConversationInitiationClientDataConversationConfigOverrideAgentPromptReasoningEffort: core.serialization.Schema<
  ConversationInitiationClientDataConversationConfigOverrideAgentPromptReasoningEffort.Raw,
  ElevenLabs.ConversationInitiationClientDataConversationConfigOverrideAgentPromptReasoningEffort
> = conversationInitiationClientDataConversationConfigOverrideAgentPromptReasoningEffort;

export declare namespace ConversationInitiationClientDataConversationConfigOverrideAgentPromptReasoningEffort {
  export type Raw = 'none' | 'minimal' | 'low' | 'medium' | 'high' | 'xhigh' | 'max';
}
