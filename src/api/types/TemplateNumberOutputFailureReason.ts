import * as core from '../../core';

export const TemplateNumberOutputFailureReason = {
  Timeout: 'timeout',
  ModelError: 'model_error',
  Moderated: 'moderated',
  InvalidParameters: 'invalid_parameters',
  DependencyFailed: 'dependency_failed',
  ChargingFailed: 'charging_failed',
  InternalError: 'internal_error',
} as const;

export type TemplateNumberOutputFailureReason =
  (typeof TemplateNumberOutputFailureReason)[keyof typeof TemplateNumberOutputFailureReason];

export const templateNumberOutputFailureReason: core.serialization.Schema<
  any,
  TemplateNumberOutputFailureReason
> = core.serialization.enum_([
  'timeout',
  'model_error',
  'moderated',
  'invalid_parameters',
  'dependency_failed',
  'charging_failed',
  'internal_error',
]);
