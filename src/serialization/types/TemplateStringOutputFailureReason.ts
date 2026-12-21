import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { templateStringOutputFailureReason } from '../../api/types/TemplateStringOutputFailureReason';

export const TemplateStringOutputFailureReason: core.serialization.Schema<
  TemplateStringOutputFailureReason.Raw,
  ElevenLabs.TemplateStringOutputFailureReason
> = templateStringOutputFailureReason;

export declare namespace TemplateStringOutputFailureReason {
  export type Raw =
    | 'timeout'
    | 'model_error'
    | 'moderated'
    | 'invalid_parameters'
    | 'dependency_failed'
    | 'charging_failed'
    | 'internal_error';
}
