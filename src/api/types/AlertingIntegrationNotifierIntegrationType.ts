import * as core from '../../core';

export const AlertingIntegrationNotifierIntegrationType = {
  Pagerduty: 'pagerduty',
  Slack: 'slack',
} as const;

export type AlertingIntegrationNotifierIntegrationType =
  (typeof AlertingIntegrationNotifierIntegrationType)[keyof typeof AlertingIntegrationNotifierIntegrationType];

export const alertingIntegrationNotifierIntegrationType: core.serialization.Schema<
  any,
  AlertingIntegrationNotifierIntegrationType
> = core.serialization.enum_(['pagerduty', 'slack']);
