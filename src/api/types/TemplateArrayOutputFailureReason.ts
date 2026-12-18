import * as core from '../../core';

export const TemplateArrayOutputFailureReason = {
  Timeout: 'timeout',
  ModelError: 'model_error',
  Moderated: 'moderated',
  InvalidParameters: 'invalid_parameters',
  DependencyFailed: 'dependency_failed',
  ChargingFailed: 'charging_failed',
  InternalError: 'internal_error',
} as const;

export type TemplateArrayOutputFailureReason =
  (typeof TemplateArrayOutputFailureReason)[keyof typeof TemplateArrayOutputFailureReason];

export const templateArrayOutputFailureReason: core.serialization.Schema<
  any,
  TemplateArrayOutputFailureReason
> = core.serialization.enum_([
  'timeout',
  'model_error',
  'moderated',
  'invalid_parameters',
  'dependency_failed',
  'charging_failed',
  'internal_error',
]);
