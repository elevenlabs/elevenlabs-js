import * as core from '../../core';
import {
  TemplateImageOutput as _TemplateImageOutput,
  templateImageOutput,
} from './TemplateImageOutput';
import {
  TemplateVideoOutput as _TemplateVideoOutput,
  templateVideoOutput,
} from './TemplateVideoOutput';
import {
  TemplateAudioOutput as _TemplateAudioOutput,
  templateAudioOutput,
} from './TemplateAudioOutput';
import {
  TemplateStringOutput as _TemplateStringOutput,
  templateStringOutput,
} from './TemplateStringOutput';
import {
  TemplateIntegerOutput as _TemplateIntegerOutput,
  templateIntegerOutput,
} from './TemplateIntegerOutput';
import {
  TemplateNumberOutput as _TemplateNumberOutput,
  templateNumberOutput,
} from './TemplateNumberOutput';
import {
  TemplateBooleanOutput as _TemplateBooleanOutput,
  templateBooleanOutput,
} from './TemplateBooleanOutput';
import {
  TemplateArrayOutput as _TemplateArrayOutput,
  templateArrayOutput,
} from './TemplateArrayOutput';
import {
  TemplateObjectOutput as _TemplateObjectOutput,
  templateObjectOutput,
} from './TemplateObjectOutput';

/**
 * One output of a template run, discriminated on `type`: the `type` of the
port's `content_schema`. Check `status` for where it is in its lifecycle.
 */
export type TemplateOutput =
  | TemplateOutput.Image
  | TemplateOutput.Video
  | TemplateOutput.Audio
  | TemplateOutput.String
  | TemplateOutput.Integer
  | TemplateOutput.Number
  | TemplateOutput.Boolean
  | TemplateOutput.Array
  | TemplateOutput.Object;

export namespace TemplateOutput {
  export interface Image extends _TemplateImageOutput {
    type: 'image';
  }
  export interface Video extends _TemplateVideoOutput {
    type: 'video';
  }
  export interface Audio extends _TemplateAudioOutput {
    type: 'audio';
  }
  export interface String extends _TemplateStringOutput {
    type: 'string';
  }
  export interface Integer extends _TemplateIntegerOutput {
    type: 'integer';
  }
  export interface Number extends _TemplateNumberOutput {
    type: 'number';
  }
  export interface Boolean extends _TemplateBooleanOutput {
    type: 'boolean';
  }
  export interface Array extends _TemplateArrayOutput {
    type: 'array';
  }
  export interface Object extends _TemplateObjectOutput {
    type: 'object';
  }
  /** One output of a template run, discriminated on `type`: the `type` of the
port's `content_schema`. Check `status` for where it is in its lifecycle. */
  export type Request =
    | TemplateOutput.Image
    | TemplateOutput.Video
    | TemplateOutput.Audio
    | TemplateOutput.String
    | TemplateOutput.Integer
    | TemplateOutput.Number
    | TemplateOutput.Boolean
    | TemplateOutput.Array
    | TemplateOutput.Object;
}

export const templateOutput: core.serialization.Schema<any, TemplateOutput> =
  core.serialization.union(core.serialization.discriminant('type', 'type'), {
    image: core.serialization.lazyObject(
      () => templateImageOutput as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    video: core.serialization.lazyObject(
      () => templateVideoOutput as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    audio: core.serialization.lazyObject(
      () => templateAudioOutput as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    string: core.serialization.lazyObject(
      () => templateStringOutput as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    integer: core.serialization.lazyObject(
      () => templateIntegerOutput as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    number: core.serialization.lazyObject(
      () => templateNumberOutput as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    boolean: core.serialization.lazyObject(
      () => templateBooleanOutput as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    array: core.serialization.lazyObject(
      () => templateArrayOutput as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    object: core.serialization.lazyObject(
      () => templateObjectOutput as unknown as core.serialization.ObjectSchema<any, any>,
    ),
  });
export const templateOutputResponse = templateOutput;
export const templateOutputRequest = templateOutput;
