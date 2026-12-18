import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { imageReferenceRequest, imageReferenceResponse } from '../../api/types/ImageReference';
import type { GenerationReference as _GenerationReference } from './GenerationReference';
import type { InlineImageReference as _InlineImageReference } from './InlineImageReference';
import type { StaticAssetReference as _StaticAssetReference } from './StaticAssetReference';

export const ImageReference: core.serialization.Schema<
  ImageReference.Raw,
  ElevenLabs.ImageReference
> = imageReferenceResponse;

export declare namespace ImageReference {
  export type Raw = ImageReference.Generation | ImageReference.Asset | ImageReference.InlineBase64;

  export interface Generation extends _GenerationReference.Raw {
    type: 'generation';
  }
  export interface Asset extends _StaticAssetReference.Raw {
    type: 'asset';
  }
  export interface InlineBase64 extends _InlineImageReference.Raw {
    type: 'inline_base64';
  }
}
