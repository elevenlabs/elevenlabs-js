import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { contentSchemaRequest, contentSchemaResponse } from '../../api/types/ContentSchema';
import type { ArraySchema as _ArraySchema } from './ArraySchema';
import type { AudioSchema as _AudioSchema } from './AudioSchema';
import type { BooleanSchema as _BooleanSchema } from './BooleanSchema';
import type { ImageSchema as _ImageSchema } from './ImageSchema';
import type { IntegerSchema as _IntegerSchema } from './IntegerSchema';
import type { NumberSchema as _NumberSchema } from './NumberSchema';
import type { ObjectSchema as _ObjectSchema } from './ObjectSchema';
import type { StringSchema as _StringSchema } from './StringSchema';
import type { VideoSchema as _VideoSchema } from './VideoSchema';
import type { VoiceSchema as _VoiceSchema } from './VoiceSchema';

export const ContentSchema: core.serialization.Schema<ContentSchema.Raw, ElevenLabs.ContentSchema> =
  contentSchemaResponse;

export declare namespace ContentSchema {
  export type Raw =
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

  export interface String extends _StringSchema.Raw {
    type: 'string';
  }
  export interface Number extends _NumberSchema.Raw {
    type: 'number';
  }
  export interface Integer extends _IntegerSchema.Raw {
    type: 'integer';
  }
  export interface Boolean extends _BooleanSchema.Raw {
    type: 'boolean';
  }
  export interface Image extends _ImageSchema.Raw {
    type: 'image';
  }
  export interface Video extends _VideoSchema.Raw {
    type: 'video';
  }
  export interface Audio extends _AudioSchema.Raw {
    type: 'audio';
  }
  export interface Voice extends _VoiceSchema.Raw {
    type: 'voice';
  }
  export interface Object extends _ObjectSchema.Raw {
    type: 'object';
  }
  export interface Array extends _ArraySchema.Raw {
    type: 'array';
  }
}
