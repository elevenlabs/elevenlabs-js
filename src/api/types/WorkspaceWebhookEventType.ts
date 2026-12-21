import * as core from '../../core';

export const WorkspaceWebhookEventType = {
  VoiceLibraryRemovalNotice: 'voice_library_removal_notice',
  SpeechToText: 'speech_to_text',
  AgentQa: 'agent_qa',
  Flows: 'flows',
  SupportTicket: 'support_ticket',
} as const;

export type WorkspaceWebhookEventType =
  (typeof WorkspaceWebhookEventType)[keyof typeof WorkspaceWebhookEventType];

export const workspaceWebhookEventType: core.serialization.Schema<any, WorkspaceWebhookEventType> =
  core.serialization.enum_([
    'voice_library_removal_notice',
    'speech_to_text',
    'agent_qa',
    'flows',
    'support_ticket',
  ]);
