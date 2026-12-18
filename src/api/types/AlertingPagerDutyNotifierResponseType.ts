import * as core from '../../core';

export const AlertingPagerDutyNotifierResponseType = {
  Integration: 'integration',
} as const;

export type AlertingPagerDutyNotifierResponseType =
  (typeof AlertingPagerDutyNotifierResponseType)[keyof typeof AlertingPagerDutyNotifierResponseType];

export const alertingPagerDutyNotifierResponseType: core.serialization.Schema<
  any,
  AlertingPagerDutyNotifierResponseType
> = core.serialization.stringLiteral('integration');
