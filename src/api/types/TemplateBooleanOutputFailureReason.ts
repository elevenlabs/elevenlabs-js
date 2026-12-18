import * as core from '../../core';

export const TemplateBooleanOutputFailureReason = {
  Timeout: 'timeout',
  ModelError: 'model_error',
  Moderated: 'moderated',
  InvalidParameters: 'invalid_parameters',
  DependencyFailed: 'dependency_failed',
  ChargingFailed: 'charging_failed',
  InternalError: 'internal_error',
} as const;

export type TemplateBooleanOutputFailureReason =
  (typeof TemplateBooleanOutputFailureReason)[keyof typeof TemplateBooleanOutputFailureReason];

export const templateBooleanOutputFailureReason: core.serialization.Schema<
  any,
  TemplateBooleanOutputFailureReason
> = core.serialization.enum_([
  'timeout',
  'model_error',
  'moderated',
  'invalid_parameters',
  'dependency_failed',
  'charging_failed',
  'internal_error',
]);
