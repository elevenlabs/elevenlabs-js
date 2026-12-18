import * as core from '../../core';

export const WebhookUsageType = {
  ConvAiAgentSettings: 'ConvAI Agent Settings',
  ConvAiSettings: 'ConvAI Settings',
  VoiceLibraryRemovalNotices: 'Voice Library Removal Notices',
  SpeechToText: 'Speech to Text',
  AgentQaEvaluations: 'Agent QA Evaluations',
  ConvAiAlerting: 'ConvAI Alerting',
  Flows: 'Flows',
  Dubbing: 'Dubbing',
  SupportTickets: 'Support Tickets',
} as const;

export type WebhookUsageType = (typeof WebhookUsageType)[keyof typeof WebhookUsageType];

export const webhookUsageType: core.serialization.Schema<any, WebhookUsageType> =
  core.serialization.enum_([
    'ConvAI Agent Settings',
    'ConvAI Settings',
    'Voice Library Removal Notices',
    'Speech to Text',
    'Agent QA Evaluations',
    'ConvAI Alerting',
    'Flows',
    'Dubbing',
    'Support Tickets',
  ]);
