import * as core from '../../core';

export const TemplateObjectOutputFailureReason = {
  Timeout: 'timeout',
  ModelError: 'model_error',
  Moderated: 'moderated',
  InvalidParameters: 'invalid_parameters',
  DependencyFailed: 'dependency_failed',
  ChargingFailed: 'charging_failed',
  InternalError: 'internal_error',
} as const;

export type TemplateObjectOutputFailureReason =
  (typeof TemplateObjectOutputFailureReason)[keyof typeof TemplateObjectOutputFailureReason];

export const templateObjectOutputFailureReason: core.serialization.Schema<
  any,
  TemplateObjectOutputFailureReason
> = core.serialization.enum_([
  'timeout',
  'model_error',
  'moderated',
  'invalid_parameters',
  'dependency_failed',
  'charging_failed',
  'internal_error',
]);
