import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { templateOutputRequest, templateOutputResponse } from '../../api/types/TemplateOutput';
import type { TemplateArrayOutput as _TemplateArrayOutput } from './TemplateArrayOutput';
import type { TemplateAudioOutput as _TemplateAudioOutput } from './TemplateAudioOutput';
import type { TemplateBooleanOutput as _TemplateBooleanOutput } from './TemplateBooleanOutput';
import type { TemplateImageOutput as _TemplateImageOutput } from './TemplateImageOutput';
import type { TemplateIntegerOutput as _TemplateIntegerOutput } from './TemplateIntegerOutput';
import type { TemplateNumberOutput as _TemplateNumberOutput } from './TemplateNumberOutput';
import type { TemplateObjectOutput as _TemplateObjectOutput } from './TemplateObjectOutput';
import type { TemplateStringOutput as _TemplateStringOutput } from './TemplateStringOutput';
import type { TemplateVideoOutput as _TemplateVideoOutput } from './TemplateVideoOutput';

export const TemplateOutput: core.serialization.Schema<
  TemplateOutput.Raw,
  ElevenLabs.TemplateOutput
> = templateOutputResponse;

export declare namespace TemplateOutput {
  export type Raw =
    | TemplateOutput.Image
    | TemplateOutput.Video
    | TemplateOutput.Audio
    | TemplateOutput.String
    | TemplateOutput.Integer
    | TemplateOutput.Number
    | TemplateOutput.Boolean
    | TemplateOutput.Array
    | TemplateOutput.Object;

  export interface Image extends _TemplateImageOutput.Raw {
    type: 'image';
  }
  export interface Video extends _TemplateVideoOutput.Raw {
    type: 'video';
  }
  export interface Audio extends _TemplateAudioOutput.Raw {
    type: 'audio';
  }
  export interface String extends _TemplateStringOutput.Raw {
    type: 'string';
  }
  export interface Integer extends _TemplateIntegerOutput.Raw {
    type: 'integer';
  }
  export interface Number extends _TemplateNumberOutput.Raw {
    type: 'number';
  }
  export interface Boolean extends _TemplateBooleanOutput.Raw {
    type: 'boolean';
  }
  export interface Array extends _TemplateArrayOutput.Raw {
    type: 'array';
  }
  export interface Object extends _TemplateObjectOutput.Raw {
    type: 'object';
  }
}
