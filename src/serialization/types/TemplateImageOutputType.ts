import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { templateImageOutputType } from '../../api/types/TemplateImageOutputType';

export const TemplateImageOutputType: core.serialization.Schema<
  TemplateImageOutputType.Raw,
  ElevenLabs.TemplateImageOutputType
> = templateImageOutputType;

export declare namespace TemplateImageOutputType {
  export type Raw = 'image';
}
