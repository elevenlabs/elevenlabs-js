import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { templateStringOutputType } from '../../api/types/TemplateStringOutputType';

export const TemplateStringOutputType: core.serialization.Schema<
  TemplateStringOutputType.Raw,
  ElevenLabs.TemplateStringOutputType
> = templateStringOutputType;

export declare namespace TemplateStringOutputType {
  export type Raw = 'string';
}
