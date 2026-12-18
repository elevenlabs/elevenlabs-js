import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { inlineAudioReferenceMimeType } from '../../api/types/InlineAudioReferenceMimeType';

export const InlineAudioReferenceMimeType: core.serialization.Schema<
  InlineAudioReferenceMimeType.Raw,
  ElevenLabs.InlineAudioReferenceMimeType
> = inlineAudioReferenceMimeType;

export declare namespace InlineAudioReferenceMimeType {
  export type Raw = 'audio/mpeg' | 'audio/wav';
}
