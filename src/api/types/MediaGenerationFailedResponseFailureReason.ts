import * as core from '../../core';

export const MediaGenerationFailedResponseFailureReason = {
  Timeout: 'timeout',
  ModelError: 'model_error',
  Moderated: 'moderated',
  InvalidParameters: 'invalid_parameters',
  DependencyFailed: 'dependency_failed',
  ChargingFailed: 'charging_failed',
  InternalError: 'internal_error',
} as const;

export type MediaGenerationFailedResponseFailureReason =
  (typeof MediaGenerationFailedResponseFailureReason)[keyof typeof MediaGenerationFailedResponseFailureReason];

export const mediaGenerationFailedResponseFailureReason: core.serialization.Schema<
  any,
  MediaGenerationFailedResponseFailureReason
> = core.serialization.enum_([
  'timeout',
  'model_error',
  'moderated',
  'invalid_parameters',
  'dependency_failed',
  'charging_failed',
  'internal_error',
]);
