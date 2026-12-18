import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { templateArrayOutputType } from '../../api/types/TemplateArrayOutputType';

export const TemplateArrayOutputType: core.serialization.Schema<
  TemplateArrayOutputType.Raw,
  ElevenLabs.TemplateArrayOutputType
> = templateArrayOutputType;

export declare namespace TemplateArrayOutputType {
  export type Raw = 'array';
}
