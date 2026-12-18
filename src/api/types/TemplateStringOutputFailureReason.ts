import * as core from '../../core';

export const TemplateStringOutputFailureReason = {
  Timeout: 'timeout',
  ModelError: 'model_error',
  Moderated: 'moderated',
  InvalidParameters: 'invalid_parameters',
  DependencyFailed: 'dependency_failed',
  ChargingFailed: 'charging_failed',
  InternalError: 'internal_error',
} as const;

export type TemplateStringOutputFailureReason =
  (typeof TemplateStringOutputFailureReason)[keyof typeof TemplateStringOutputFailureReason];

export const templateStringOutputFailureReason: core.serialization.Schema<
  any,
  TemplateStringOutputFailureReason
> = core.serialization.enum_([
  'timeout',
  'model_error',
  'moderated',
  'invalid_parameters',
  'dependency_failed',
  'charging_failed',
  'internal_error',
]);
