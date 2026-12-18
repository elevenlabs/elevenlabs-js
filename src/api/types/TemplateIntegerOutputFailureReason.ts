import * as core from '../../core';

export const TemplateIntegerOutputFailureReason = {
  Timeout: 'timeout',
  ModelError: 'model_error',
  Moderated: 'moderated',
  InvalidParameters: 'invalid_parameters',
  DependencyFailed: 'dependency_failed',
  ChargingFailed: 'charging_failed',
  InternalError: 'internal_error',
} as const;

export type TemplateIntegerOutputFailureReason =
  (typeof TemplateIntegerOutputFailureReason)[keyof typeof TemplateIntegerOutputFailureReason];

export const templateIntegerOutputFailureReason: core.serialization.Schema<
  any,
  TemplateIntegerOutputFailureReason
> = core.serialization.enum_([
  'timeout',
  'model_error',
  'moderated',
  'invalid_parameters',
  'dependency_failed',
  'charging_failed',
  'internal_error',
]);
