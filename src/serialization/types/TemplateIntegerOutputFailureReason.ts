import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { templateIntegerOutputFailureReason } from '../../api/types/TemplateIntegerOutputFailureReason';

export const TemplateIntegerOutputFailureReason: core.serialization.Schema<
  TemplateIntegerOutputFailureReason.Raw,
  ElevenLabs.TemplateIntegerOutputFailureReason
> = templateIntegerOutputFailureReason;

export declare namespace TemplateIntegerOutputFailureReason {
  export type Raw =
    | 'timeout'
    | 'model_error'
    | 'moderated'
    | 'invalid_parameters'
    | 'dependency_failed'
    | 'charging_failed'
    | 'internal_error';
}
