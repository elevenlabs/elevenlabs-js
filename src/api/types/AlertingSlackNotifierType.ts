import * as core from '../../core';

export const AlertingSlackNotifierType = {
  Integration: 'integration',
} as const;

export type AlertingSlackNotifierType =
  (typeof AlertingSlackNotifierType)[keyof typeof AlertingSlackNotifierType];

export const alertingSlackNotifierType: core.serialization.Schema<any, AlertingSlackNotifierType> =
  core.serialization.stringLiteral('integration');
