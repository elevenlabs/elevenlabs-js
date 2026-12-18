import * as core from '../../core';

export const AlertingSlackNotifierIntegrationType = {
  Slack: 'slack',
} as const;

export type AlertingSlackNotifierIntegrationType =
  (typeof AlertingSlackNotifierIntegrationType)[keyof typeof AlertingSlackNotifierIntegrationType];

export const alertingSlackNotifierIntegrationType: core.serialization.Schema<
  any,
  AlertingSlackNotifierIntegrationType
> = core.serialization.stringLiteral('slack');
