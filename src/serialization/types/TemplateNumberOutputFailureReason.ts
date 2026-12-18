import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { templateNumberOutputFailureReason } from '../../api/types/TemplateNumberOutputFailureReason';

export const TemplateNumberOutputFailureReason: core.serialization.Schema<
  TemplateNumberOutputFailureReason.Raw,
  ElevenLabs.TemplateNumberOutputFailureReason
> = templateNumberOutputFailureReason;

export declare namespace TemplateNumberOutputFailureReason {
  export type Raw =
    | 'timeout'
    | 'model_error'
    | 'moderated'
    | 'invalid_parameters'
    | 'dependency_failed'
    | 'charging_failed'
    | 'internal_error';
}
