import * as core from '../../core';

export const AlertingSlackNotifierResponseType = {
  Integration: 'integration',
} as const;

export type AlertingSlackNotifierResponseType =
  (typeof AlertingSlackNotifierResponseType)[keyof typeof AlertingSlackNotifierResponseType];

export const alertingSlackNotifierResponseType: core.serialization.Schema<
  any,
  AlertingSlackNotifierResponseType
> = core.serialization.stringLiteral('integration');
