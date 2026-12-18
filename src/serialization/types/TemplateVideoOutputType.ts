import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { templateVideoOutputType } from '../../api/types/TemplateVideoOutputType';

export const TemplateVideoOutputType: core.serialization.Schema<
  TemplateVideoOutputType.Raw,
  ElevenLabs.TemplateVideoOutputType
> = templateVideoOutputType;

export declare namespace TemplateVideoOutputType {
  export type Raw = 'video';
}
