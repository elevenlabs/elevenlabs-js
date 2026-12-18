import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { inlineVideoReferenceType } from '../../api/types/InlineVideoReferenceType';

export const InlineVideoReferenceType: core.serialization.Schema<
  InlineVideoReferenceType.Raw,
  ElevenLabs.InlineVideoReferenceType
> = inlineVideoReferenceType;

export declare namespace InlineVideoReferenceType {
  export type Raw = 'inline_base64';
}
