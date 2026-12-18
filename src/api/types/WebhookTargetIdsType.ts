import * as core from '../../core';

export const WebhookTargetIdsType = {
  Ids: 'ids',
} as const;

export type WebhookTargetIdsType = (typeof WebhookTargetIdsType)[keyof typeof WebhookTargetIdsType];

export const webhookTargetIdsType: core.serialization.Schema<any, WebhookTargetIdsType> =
  core.serialization.stringLiteral('ids');
