import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { videoReferenceRequest, videoReferenceResponse } from '../../api/types/VideoReference';
import type { GenerationReference as _GenerationReference } from './GenerationReference';
import type { InlineVideoReference as _InlineVideoReference } from './InlineVideoReference';
import type { StaticAssetReference as _StaticAssetReference } from './StaticAssetReference';

export const VideoReference: core.serialization.Schema<
  VideoReference.Raw,
  ElevenLabs.VideoReference
> = videoReferenceResponse;

export declare namespace VideoReference {
  export type Raw = VideoReference.Generation | VideoReference.Asset | VideoReference.InlineBase64;

  export interface Generation extends _GenerationReference.Raw {
    type: 'generation';
  }
  export interface Asset extends _StaticAssetReference.Raw {
    type: 'asset';
  }
  export interface InlineBase64 extends _InlineVideoReference.Raw {
    type: 'inline_base64';
  }
}
