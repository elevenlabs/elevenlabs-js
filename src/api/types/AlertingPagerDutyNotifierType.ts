import * as core from '../../core';

export const AlertingPagerDutyNotifierType = {
  Integration: 'integration',
} as const;

export type AlertingPagerDutyNotifierType =
  (typeof AlertingPagerDutyNotifierType)[keyof typeof AlertingPagerDutyNotifierType];

export const alertingPagerDutyNotifierType: core.serialization.Schema<
  any,
  AlertingPagerDutyNotifierType
> = core.serialization.stringLiteral('integration');
