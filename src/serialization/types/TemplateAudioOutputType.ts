import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { templateAudioOutputType } from '../../api/types/TemplateAudioOutputType';

export const TemplateAudioOutputType: core.serialization.Schema<
  TemplateAudioOutputType.Raw,
  ElevenLabs.TemplateAudioOutputType
> = templateAudioOutputType;

export declare namespace TemplateAudioOutputType {
  export type Raw = 'audio';
}
