import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { templateObjectOutputType } from '../../api/types/TemplateObjectOutputType';

export const TemplateObjectOutputType: core.serialization.Schema<
  TemplateObjectOutputType.Raw,
  ElevenLabs.TemplateObjectOutputType
> = templateObjectOutputType;

export declare namespace TemplateObjectOutputType {
  export type Raw = 'object';
}
