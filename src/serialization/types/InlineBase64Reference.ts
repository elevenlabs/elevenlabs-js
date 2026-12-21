import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  inlineBase64ReferenceRequest,
  inlineBase64ReferenceResponse,
} from '../../api/types/InlineBase64Reference';
import type { InlineBase64ReferenceMimeType } from './InlineBase64ReferenceMimeType';
import type { InlineBase64ReferenceType } from './InlineBase64ReferenceType';

export const InlineBase64Reference: core.serialization.Schema<
  InlineBase64Reference.Raw,
  ElevenLabs.InlineBase64Reference
> = inlineBase64ReferenceResponse as unknown as core.serialization.Schema<
  InlineBase64Reference.Raw,
  ElevenLabs.InlineBase64Reference
>;

export declare namespace InlineBase64Reference {
  export interface Raw {
    type: InlineBase64ReferenceType.Raw;
    content_base64: string;
    mime_type: InlineBase64ReferenceMimeType.Raw;
  }
}
