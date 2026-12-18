import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { templateAudioOutputFailureReason } from '../../api/types/TemplateAudioOutputFailureReason';

export const TemplateAudioOutputFailureReason: core.serialization.Schema<
  TemplateAudioOutputFailureReason.Raw,
  ElevenLabs.TemplateAudioOutputFailureReason
> = templateAudioOutputFailureReason;

export declare namespace TemplateAudioOutputFailureReason {
  export type Raw =
    | 'timeout'
    | 'model_error'
    | 'moderated'
    | 'invalid_parameters'
    | 'dependency_failed'
    | 'charging_failed'
    | 'internal_error';
}
