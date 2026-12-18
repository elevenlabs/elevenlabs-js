import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { inlineImageReferenceType } from '../../api/types/InlineImageReferenceType';

export const InlineImageReferenceType: core.serialization.Schema<
  InlineImageReferenceType.Raw,
  ElevenLabs.InlineImageReferenceType
> = inlineImageReferenceType;

export declare namespace InlineImageReferenceType {
  export type Raw = 'inline_base64';
}
