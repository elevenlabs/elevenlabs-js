import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  inlineAudioReferenceRequest,
  inlineAudioReferenceResponse,
} from '../../api/types/InlineAudioReference';
import type { InlineAudioReferenceMimeType } from './InlineAudioReferenceMimeType';
import type { InlineAudioReferenceType } from './InlineAudioReferenceType';

export const InlineAudioReference: core.serialization.Schema<
  InlineAudioReference.Raw,
  ElevenLabs.InlineAudioReference
> = inlineAudioReferenceResponse as unknown as core.serialization.Schema<
  InlineAudioReference.Raw,
  ElevenLabs.InlineAudioReference
>;

export declare namespace InlineAudioReference {
  export interface Raw {
    type: InlineAudioReferenceType.Raw;
    content_base64: string;
    mime_type: InlineAudioReferenceMimeType.Raw;
  }
}
