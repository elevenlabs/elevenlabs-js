import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { inlineBase64ReferenceType } from '../../api/types/InlineBase64ReferenceType';

export const InlineBase64ReferenceType: core.serialization.Schema<
  InlineBase64ReferenceType.Raw,
  ElevenLabs.InlineBase64ReferenceType
> = inlineBase64ReferenceType;

export declare namespace InlineBase64ReferenceType {
  export type Raw = 'inline_base64';
}
