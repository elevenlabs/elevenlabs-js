import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { audioReferenceRequest, audioReferenceResponse } from '../../api/types/AudioReference';
import type { GenerationReference as _GenerationReference } from './GenerationReference';
import type { InlineAudioReference as _InlineAudioReference } from './InlineAudioReference';
import type { StaticAssetReference as _StaticAssetReference } from './StaticAssetReference';

export const AudioReference: core.serialization.Schema<
  AudioReference.Raw,
  ElevenLabs.AudioReference
> = audioReferenceResponse;

export declare namespace AudioReference {
  export type Raw = AudioReference.Generation | AudioReference.Asset | AudioReference.InlineBase64;

  export interface Generation extends _GenerationReference.Raw {
    type: 'generation';
  }
  export interface Asset extends _StaticAssetReference.Raw {
    type: 'asset';
  }
  export interface InlineBase64 extends _InlineAudioReference.Raw {
    type: 'inline_base64';
  }
}
