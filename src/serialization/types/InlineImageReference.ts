import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  inlineImageReferenceRequest,
  inlineImageReferenceResponse,
} from '../../api/types/InlineImageReference';
import type { InlineImageReferenceMimeType } from './InlineImageReferenceMimeType';
import type { InlineImageReferenceType } from './InlineImageReferenceType';

export const InlineImageReference: core.serialization.Schema<
  InlineImageReference.Raw,
  ElevenLabs.InlineImageReference
> = inlineImageReferenceResponse as unknown as core.serialization.Schema<
  InlineImageReference.Raw,
  ElevenLabs.InlineImageReference
>;

export declare namespace InlineImageReference {
  export interface Raw {
    type: InlineImageReferenceType.Raw;
    content_base64: string;
    mime_type: InlineImageReferenceMimeType.Raw;
  }
}
