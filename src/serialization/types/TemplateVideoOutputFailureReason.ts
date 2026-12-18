import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { templateVideoOutputFailureReason } from '../../api/types/TemplateVideoOutputFailureReason';

export const TemplateVideoOutputFailureReason: core.serialization.Schema<
  TemplateVideoOutputFailureReason.Raw,
  ElevenLabs.TemplateVideoOutputFailureReason
> = templateVideoOutputFailureReason;

export declare namespace TemplateVideoOutputFailureReason {
  export type Raw =
    | 'timeout'
    | 'model_error'
    | 'moderated'
    | 'invalid_parameters'
    | 'dependency_failed'
    | 'charging_failed'
    | 'internal_error';
}
