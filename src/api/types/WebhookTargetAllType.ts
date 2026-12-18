import * as core from '../../core';

export const WebhookTargetAllType = {
  All: 'all',
} as const;

export type WebhookTargetAllType = (typeof WebhookTargetAllType)[keyof typeof WebhookTargetAllType];

export const webhookTargetAllType: core.serialization.Schema<any, WebhookTargetAllType> =
  core.serialization.stringLiteral('all');
