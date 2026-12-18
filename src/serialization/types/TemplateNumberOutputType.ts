import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { templateNumberOutputType } from '../../api/types/TemplateNumberOutputType';

export const TemplateNumberOutputType: core.serialization.Schema<
  TemplateNumberOutputType.Raw,
  ElevenLabs.TemplateNumberOutputType
> = templateNumberOutputType;

export declare namespace TemplateNumberOutputType {
  export type Raw = 'number';
}
