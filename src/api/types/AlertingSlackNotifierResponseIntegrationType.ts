import * as core from '../../core';

export const AlertingSlackNotifierResponseIntegrationType = {
  Slack: 'slack',
} as const;

export type AlertingSlackNotifierResponseIntegrationType =
  (typeof AlertingSlackNotifierResponseIntegrationType)[keyof typeof AlertingSlackNotifierResponseIntegrationType];

export const alertingSlackNotifierResponseIntegrationType: core.serialization.Schema<
  any,
  AlertingSlackNotifierResponseIntegrationType
> = core.serialization.stringLiteral('slack');
