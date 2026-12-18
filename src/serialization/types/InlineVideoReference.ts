import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  inlineVideoReferenceRequest,
  inlineVideoReferenceResponse,
} from '../../api/types/InlineVideoReference';
import type { InlineVideoReferenceMimeType } from './InlineVideoReferenceMimeType';
import type { InlineVideoReferenceType } from './InlineVideoReferenceType';

export const InlineVideoReference: core.serialization.Schema<
  InlineVideoReference.Raw,
  ElevenLabs.InlineVideoReference
> = inlineVideoReferenceResponse as unknown as core.serialization.Schema<
  InlineVideoReference.Raw,
  ElevenLabs.InlineVideoReference
>;

export declare namespace InlineVideoReference {
  export interface Raw {
    type: InlineVideoReferenceType.Raw;
    content_base64: string;
    mime_type: InlineVideoReferenceMimeType.Raw;
  }
}
