import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { templateIntegerOutputType } from '../../api/types/TemplateIntegerOutputType';

export const TemplateIntegerOutputType: core.serialization.Schema<
  TemplateIntegerOutputType.Raw,
  ElevenLabs.TemplateIntegerOutputType
> = templateIntegerOutputType;

export declare namespace TemplateIntegerOutputType {
  export type Raw = 'integer';
}
