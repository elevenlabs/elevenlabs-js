import * as core from '../../core';
import {
  GenerationReference as _GenerationReference,
  generationReference,
} from './GenerationReference';
import {
  StaticAssetReference as _StaticAssetReference,
  staticAssetReference,
} from './StaticAssetReference';
import { VoiceReference as _VoiceReference, voiceReference } from './VoiceReference';
import {
  InlineBase64Reference as _InlineBase64Reference,
  inlineBase64Reference,
} from './InlineBase64Reference';

export type TemplateInputReference =
  | TemplateInputReference.Generation
  | TemplateInputReference.Asset
  | TemplateInputReference.Voice
  | TemplateInputReference.InlineBase64;

export namespace TemplateInputReference {
  export interface Generation extends _GenerationReference {
    type: 'generation';
  }
  export interface Asset extends _StaticAssetReference {
    type: 'asset';
  }
  export interface Voice extends _VoiceReference {
    type: 'voice';
  }
  export interface InlineBase64 extends _InlineBase64Reference {
    type: 'inline_base64';
  }
}

export const templateInputReference: core.serialization.Schema<any, TemplateInputReference> =
  core.serialization.union(core.serialization.discriminant('type', 'type'), {
    generation: core.serialization.lazyObject(
      () => generationReference as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    asset: core.serialization.lazyObject(
      () => staticAssetReference as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    voice: core.serialization.lazyObject(
      () => voiceReference as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    inline_base64: core.serialization.lazyObject(
      () => inlineBase64Reference as unknown as core.serialization.ObjectSchema<any, any>,
    ),
  });
export const templateInputReferenceResponse = templateInputReference;
export const templateInputReferenceRequest = templateInputReference;
