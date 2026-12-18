import * as core from '../../core';
import { StringSchema as _StringSchema, stringSchema } from './StringSchema';
import { NumberSchema as _NumberSchema, numberSchema } from './NumberSchema';
import { IntegerSchema as _IntegerSchema, integerSchema } from './IntegerSchema';
import { BooleanSchema as _BooleanSchema, booleanSchema } from './BooleanSchema';
import { ImageSchema as _ImageSchema, imageSchema } from './ImageSchema';
import { VideoSchema as _VideoSchema, videoSchema } from './VideoSchema';
import { AudioSchema as _AudioSchema, audioSchema } from './AudioSchema';
import { VoiceSchema as _VoiceSchema, voiceSchema } from './VoiceSchema';
import { ObjectSchema as _ObjectSchema, objectSchema } from './ObjectSchema';
import { ArraySchema as _ArraySchema, arraySchema } from './ArraySchema';

export type ContentSchema =
  | ContentSchema.String
  | ContentSchema.Number
  | ContentSchema.Integer
  | ContentSchema.Boolean
  | ContentSchema.Image
  | ContentSchema.Video
  | ContentSchema.Audio
  | ContentSchema.Voice
  | ContentSchema.Object
  | ContentSchema.Array;

export namespace ContentSchema {
  export interface String extends _StringSchema {
    type: 'string';
  }
  export interface Number extends _NumberSchema {
    type: 'number';
  }
  export interface Integer extends _IntegerSchema {
    type: 'integer';
  }
  export interface Boolean extends _BooleanSchema {
    type: 'boolean';
  }
  export interface Image extends _ImageSchema {
    type: 'image';
  }
  export interface Video extends _VideoSchema {
    type: 'video';
  }
  export interface Audio extends _AudioSchema {
    type: 'audio';
  }
  export interface Voice extends _VoiceSchema {
    type: 'voice';
  }
  export interface Object extends _ObjectSchema {
    type: 'object';
  }
  export interface Array extends _ArraySchema {
    type: 'array';
  }
}

export const contentSchema: core.serialization.Schema<any, ContentSchema> =
  core.serialization.union(core.serialization.discriminant('type', 'type'), {
    string: core.serialization.lazyObject(
      () => stringSchema as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    number: core.serialization.lazyObject(
      () => numberSchema as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    integer: core.serialization.lazyObject(
      () => integerSchema as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    boolean: core.serialization.lazyObject(
      () => booleanSchema as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    image: core.serialization.lazyObject(
      () => imageSchema as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    video: core.serialization.lazyObject(
      () => videoSchema as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    audio: core.serialization.lazyObject(
      () => audioSchema as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    voice: core.serialization.lazyObject(
      () => voiceSchema as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    object: core.serialization.lazyObject(
      () => objectSchema as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    array: core.serialization.lazyObject(
      () => arraySchema as unknown as core.serialization.ObjectSchema<any, any>,
    ),
  });
export const contentSchemaResponse = contentSchema;
export const contentSchemaRequest = contentSchema;
