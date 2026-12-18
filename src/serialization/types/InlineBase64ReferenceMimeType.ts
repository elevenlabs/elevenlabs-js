import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { inlineBase64ReferenceMimeType } from '../../api/types/InlineBase64ReferenceMimeType';

export const InlineBase64ReferenceMimeType: core.serialization.Schema<
  InlineBase64ReferenceMimeType.Raw,
  ElevenLabs.InlineBase64ReferenceMimeType
> = inlineBase64ReferenceMimeType;

export declare namespace InlineBase64ReferenceMimeType {
  export type Raw =
    | 'image/jpeg'
    | 'image/png'
    | 'image/webp'
    | 'image/heic'
    | 'image/heif'
    | 'audio/mpeg'
    | 'audio/wav'
    | 'video/mp4'
    | 'video/quicktime'
    | 'video/webm';
}
