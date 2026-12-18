import * as core from '../../core';

export const SecretDependencyType = {
  ConversationInitiationWebhook: 'conversation_initiation_webhook',
} as const;

export type SecretDependencyType = (typeof SecretDependencyType)[keyof typeof SecretDependencyType];

export const secretDependencyType: core.serialization.Schema<any, SecretDependencyType> =
  core.serialization.stringLiteral('conversation_initiation_webhook');
