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
  InlineImageReference as _InlineImageReference,
  inlineImageReference,
} from './InlineImageReference';

export type ImageReference =
  | ImageReference.Generation
  | ImageReference.Asset
  | ImageReference.InlineBase64;

export namespace ImageReference {
  export interface Generation extends _GenerationReference {
    type: 'generation';
  }
  export interface Asset extends _StaticAssetReference {
    type: 'asset';
  }
  export interface InlineBase64 extends _InlineImageReference {
    type: 'inline_base64';
  }
}

export const imageReference: core.serialization.Schema<any, ImageReference> =
  core.serialization.union(core.serialization.discriminant('type', 'type'), {
    generation: core.serialization.lazyObject(
      () => generationReference as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    asset: core.serialization.lazyObject(
      () => staticAssetReference as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    inline_base64: core.serialization.lazyObject(
      () => inlineImageReference as unknown as core.serialization.ObjectSchema<any, any>,
    ),
  });
export const imageReferenceResponse = imageReference;
export const imageReferenceRequest = imageReference;
