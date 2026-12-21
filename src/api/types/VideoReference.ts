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
  InlineVideoReference as _InlineVideoReference,
  inlineVideoReference,
} from './InlineVideoReference';

export type VideoReference =
  | VideoReference.Generation
  | VideoReference.Asset
  | VideoReference.InlineBase64;

export namespace VideoReference {
  export interface Generation extends _GenerationReference {
    type: 'generation';
  }
  export interface Asset extends _StaticAssetReference {
    type: 'asset';
  }
  export interface InlineBase64 extends _InlineVideoReference {
    type: 'inline_base64';
  }
}

export const videoReference: core.serialization.Schema<any, VideoReference> =
  core.serialization.union(core.serialization.discriminant('type', 'type'), {
    generation: core.serialization.lazyObject(
      () => generationReference as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    asset: core.serialization.lazyObject(
      () => staticAssetReference as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    inline_base64: core.serialization.lazyObject(
      () => inlineVideoReference as unknown as core.serialization.ObjectSchema<any, any>,
    ),
  });
export const videoReferenceResponse = videoReference;
export const videoReferenceRequest = videoReference;
