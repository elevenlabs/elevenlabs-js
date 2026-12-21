import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { templateObjectOutputFailureReason } from '../../api/types/TemplateObjectOutputFailureReason';

export const TemplateObjectOutputFailureReason: core.serialization.Schema<
  TemplateObjectOutputFailureReason.Raw,
  ElevenLabs.TemplateObjectOutputFailureReason
> = templateObjectOutputFailureReason;

export declare namespace TemplateObjectOutputFailureReason {
  export type Raw =
    | 'timeout'
    | 'model_error'
    | 'moderated'
    | 'invalid_parameters'
    | 'dependency_failed'
    | 'charging_failed'
    | 'internal_error';
}
