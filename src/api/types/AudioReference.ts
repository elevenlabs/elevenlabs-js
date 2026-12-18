import * as core from '../../core';
import {
  GenerationReference as _GenerationReference,
  generationReference,
} from './GenerationReference';
import {
  StaticAssetReference as _StaticAssetReference,
  staticAssetReference,
} from './StaticAssetReference';
import {
  InlineAudioReference as _InlineAudioReference,
  inlineAudioReference,
} from './InlineAudioReference';

export type AudioReference =
  | AudioReference.Generation
  | AudioReference.Asset
  | AudioReference.InlineBase64;

export namespace AudioReference {
  export interface Generation extends _GenerationReference {
    type: 'generation';
  }
  export interface Asset extends _StaticAssetReference {
    type: 'asset';
  }
  export interface InlineBase64 extends _InlineAudioReference {
    type: 'inline_base64';
  }
}

export const audioReference: core.serialization.Schema<any, AudioReference> =
  core.serialization.union(core.serialization.discriminant('type', 'type'), {
    generation: core.serialization.lazyObject(
      () => generationReference as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    asset: core.serialization.lazyObject(
      () => staticAssetReference as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    inline_base64: core.serialization.lazyObject(
      () => inlineAudioReference as unknown as core.serialization.ObjectSchema<any, any>,
    ),
  });
export const audioReferenceResponse = audioReference;
export const audioReferenceRequest = audioReference;
