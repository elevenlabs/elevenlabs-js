import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  templateInputReferenceRequest,
  templateInputReferenceResponse,
} from '../../api/types/TemplateInputReference';
import type { GenerationReference as _GenerationReference } from './GenerationReference';
import type { InlineBase64Reference as _InlineBase64Reference } from './InlineBase64Reference';
import type { StaticAssetReference as _StaticAssetReference } from './StaticAssetReference';
import type { VoiceReference as _VoiceReference } from './VoiceReference';

export const TemplateInputReference: core.serialization.Schema<
  TemplateInputReference.Raw,
  ElevenLabs.TemplateInputReference
> = templateInputReferenceResponse;

export declare namespace TemplateInputReference {
  export type Raw =
    | TemplateInputReference.Generation
    | TemplateInputReference.Asset
    | TemplateInputReference.Voice
    | TemplateInputReference.InlineBase64;

  export interface Generation extends _GenerationReference.Raw {
    type: 'generation';
  }
  export interface Asset extends _StaticAssetReference.Raw {
    type: 'asset';
  }
  export interface Voice extends _VoiceReference.Raw {
    type: 'voice';
  }
  export interface InlineBase64 extends _InlineBase64Reference.Raw {
    type: 'inline_base64';
  }
}
