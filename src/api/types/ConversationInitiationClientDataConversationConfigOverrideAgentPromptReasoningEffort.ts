import * as core from '../../core';

export const ConversationInitiationClientDataConversationConfigOverrideAgentPromptReasoningEffort =
  {
    None: 'none',
    Minimal: 'minimal',
    Low: 'low',
    Medium: 'medium',
    High: 'high',
    Xhigh: 'xhigh',
    Max: 'max',
  } as const;

export type ConversationInitiationClientDataConversationConfigOverrideAgentPromptReasoningEffort =
  (typeof ConversationInitiationClientDataConversationConfigOverrideAgentPromptReasoningEffort)[keyof typeof ConversationInitiationClientDataConversationConfigOverrideAgentPromptReasoningEffort];

export const conversationInitiationClientDataConversationConfigOverrideAgentPromptReasoningEffort: core.serialization.Schema<
  any,
  ConversationInitiationClientDataConversationConfigOverrideAgentPromptReasoningEffort
> = core.serialization.enum_(['none', 'minimal', 'low', 'medium', 'high', 'xhigh', 'max']);
