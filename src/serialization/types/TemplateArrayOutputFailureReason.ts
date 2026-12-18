import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { templateArrayOutputFailureReason } from '../../api/types/TemplateArrayOutputFailureReason';

export const TemplateArrayOutputFailureReason: core.serialization.Schema<
  TemplateArrayOutputFailureReason.Raw,
  ElevenLabs.TemplateArrayOutputFailureReason
> = templateArrayOutputFailureReason;

export declare namespace TemplateArrayOutputFailureReason {
  export type Raw =
    | 'timeout'
    | 'model_error'
    | 'moderated'
    | 'invalid_parameters'
    | 'dependency_failed'
    | 'charging_failed'
    | 'internal_error';
}
