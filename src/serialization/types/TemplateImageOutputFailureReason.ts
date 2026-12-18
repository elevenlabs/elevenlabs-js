import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { templateImageOutputFailureReason } from '../../api/types/TemplateImageOutputFailureReason';

export const TemplateImageOutputFailureReason: core.serialization.Schema<
  TemplateImageOutputFailureReason.Raw,
  ElevenLabs.TemplateImageOutputFailureReason
> = templateImageOutputFailureReason;

export declare namespace TemplateImageOutputFailureReason {
  export type Raw =
    | 'timeout'
    | 'model_error'
    | 'moderated'
    | 'invalid_parameters'
    | 'dependency_failed'
    | 'charging_failed'
    | 'internal_error';
}
