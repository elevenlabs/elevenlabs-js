import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { inlineImageReferenceMimeType } from '../../api/types/InlineImageReferenceMimeType';

export const InlineImageReferenceMimeType: core.serialization.Schema<
  InlineImageReferenceMimeType.Raw,
  ElevenLabs.InlineImageReferenceMimeType
> = inlineImageReferenceMimeType;

export declare namespace InlineImageReferenceMimeType {
  export type Raw = 'image/jpeg' | 'image/png' | 'image/webp' | 'image/heic' | 'image/heif';
}
