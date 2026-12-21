import * as core from '../../core';

export const AlertingPagerDutyNotifierIntegrationType = {
  Pagerduty: 'pagerduty',
} as const;

export type AlertingPagerDutyNotifierIntegrationType =
  (typeof AlertingPagerDutyNotifierIntegrationType)[keyof typeof AlertingPagerDutyNotifierIntegrationType];

export const alertingPagerDutyNotifierIntegrationType: core.serialization.Schema<
  any,
  AlertingPagerDutyNotifierIntegrationType
> = core.serialization.stringLiteral('pagerduty');
