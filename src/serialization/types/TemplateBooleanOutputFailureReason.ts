import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { templateBooleanOutputFailureReason } from '../../api/types/TemplateBooleanOutputFailureReason';

export const TemplateBooleanOutputFailureReason: core.serialization.Schema<
  TemplateBooleanOutputFailureReason.Raw,
  ElevenLabs.TemplateBooleanOutputFailureReason
> = templateBooleanOutputFailureReason;

export declare namespace TemplateBooleanOutputFailureReason {
  export type Raw =
    | 'timeout'
    | 'model_error'
    | 'moderated'
    | 'invalid_parameters'
    | 'dependency_failed'
    | 'charging_failed'
    | 'internal_error';
}
