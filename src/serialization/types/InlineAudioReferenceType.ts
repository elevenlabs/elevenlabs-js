import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { inlineAudioReferenceType } from '../../api/types/InlineAudioReferenceType';

export const InlineAudioReferenceType: core.serialization.Schema<
  InlineAudioReferenceType.Raw,
  ElevenLabs.InlineAudioReferenceType
> = inlineAudioReferenceType;

export declare namespace InlineAudioReferenceType {
  export type Raw = 'inline_base64';
}
