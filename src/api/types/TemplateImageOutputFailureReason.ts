import * as core from '../../core';

export const TemplateImageOutputFailureReason = {
  Timeout: 'timeout',
  ModelError: 'model_error',
  Moderated: 'moderated',
  InvalidParameters: 'invalid_parameters',
  DependencyFailed: 'dependency_failed',
  ChargingFailed: 'charging_failed',
  InternalError: 'internal_error',
} as const;

export type TemplateImageOutputFailureReason =
  (typeof TemplateImageOutputFailureReason)[keyof typeof TemplateImageOutputFailureReason];

export const templateImageOutputFailureReason: core.serialization.Schema<
  any,
  TemplateImageOutputFailureReason
> = core.serialization.enum_([
  'timeout',
  'model_error',
  'moderated',
  'invalid_parameters',
  'dependency_failed',
  'charging_failed',
  'internal_error',
]);
