import * as core from '../../core';

export const TemplateVideoOutputFailureReason = {
  Timeout: 'timeout',
  ModelError: 'model_error',
  Moderated: 'moderated',
  InvalidParameters: 'invalid_parameters',
  DependencyFailed: 'dependency_failed',
  ChargingFailed: 'charging_failed',
  InternalError: 'internal_error',
} as const;

export type TemplateVideoOutputFailureReason =
  (typeof TemplateVideoOutputFailureReason)[keyof typeof TemplateVideoOutputFailureReason];

export const templateVideoOutputFailureReason: core.serialization.Schema<
  any,
  TemplateVideoOutputFailureReason
> = core.serialization.enum_([
  'timeout',
  'model_error',
  'moderated',
  'invalid_parameters',
  'dependency_failed',
  'charging_failed',
  'internal_error',
]);
