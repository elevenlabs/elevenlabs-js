import * as core from '../../core';

export const AlertingPagerDutyNotifierResponseIntegrationType = {
  Pagerduty: 'pagerduty',
} as const;

export type AlertingPagerDutyNotifierResponseIntegrationType =
  (typeof AlertingPagerDutyNotifierResponseIntegrationType)[keyof typeof AlertingPagerDutyNotifierResponseIntegrationType];

export const alertingPagerDutyNotifierResponseIntegrationType: core.serialization.Schema<
  any,
  AlertingPagerDutyNotifierResponseIntegrationType
> = core.serialization.stringLiteral('pagerduty');
