import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { inlineVideoReferenceMimeType } from '../../api/types/InlineVideoReferenceMimeType';

export const InlineVideoReferenceMimeType: core.serialization.Schema<
  InlineVideoReferenceMimeType.Raw,
  ElevenLabs.InlineVideoReferenceMimeType
> = inlineVideoReferenceMimeType;

export declare namespace InlineVideoReferenceMimeType {
  export type Raw = 'video/mp4' | 'video/quicktime' | 'video/webm';
}
