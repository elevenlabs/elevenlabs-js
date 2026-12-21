import * as core from '../../core';

export const ScribeWarningMessageType = {
  Warning: 'warning',
} as const;

export type ScribeWarningMessageType =
  (typeof ScribeWarningMessageType)[keyof typeof ScribeWarningMessageType];

export const scribeWarningMessageType: core.serialization.Schema<any, ScribeWarningMessageType> =
  core.serialization.stringLiteral('warning');
