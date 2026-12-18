import * as core from '../../core';

export const ConflictSection = {
  ConversationConfig: 'conversation_config',
  PlatformSettings: 'platform_settings',
  Procedures: 'procedures',
  Workflow: 'workflow',
} as const;

export type ConflictSection = (typeof ConflictSection)[keyof typeof ConflictSection];

export const conflictSection: core.serialization.Schema<any, ConflictSection> =
  core.serialization.enum_(['conversation_config', 'platform_settings', 'procedures', 'workflow']);
