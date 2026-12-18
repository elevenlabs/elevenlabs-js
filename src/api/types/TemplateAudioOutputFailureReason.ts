import * as core from '../../core';

export const TemplateAudioOutputFailureReason = {
  Timeout: 'timeout',
  ModelError: 'model_error',
  Moderated: 'moderated',
  InvalidParameters: 'invalid_parameters',
  DependencyFailed: 'dependency_failed',
  ChargingFailed: 'charging_failed',
  InternalError: 'internal_error',
} as const;

export type TemplateAudioOutputFailureReason =
  (typeof TemplateAudioOutputFailureReason)[keyof typeof TemplateAudioOutputFailureReason];

export const templateAudioOutputFailureReason: core.serialization.Schema<
  any,
  TemplateAudioOutputFailureReason
> = core.serialization.enum_([
  'timeout',
  'model_error',
  'moderated',
  'invalid_parameters',
  'dependency_failed',
  'charging_failed',
  'internal_error',
]);
