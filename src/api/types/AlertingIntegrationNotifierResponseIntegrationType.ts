import * as core from '../../core';

export const AlertingIntegrationNotifierResponseIntegrationType = {
  Pagerduty: 'pagerduty',
  Slack: 'slack',
} as const;

export type AlertingIntegrationNotifierResponseIntegrationType =
  (typeof AlertingIntegrationNotifierResponseIntegrationType)[keyof typeof AlertingIntegrationNotifierResponseIntegrationType];

export const alertingIntegrationNotifierResponseIntegrationType: core.serialization.Schema<
  any,
  AlertingIntegrationNotifierResponseIntegrationType
> = core.serialization.enum_(['pagerduty', 'slack']);
