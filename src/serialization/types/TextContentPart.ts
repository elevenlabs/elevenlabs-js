import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { textContentPartRequest, textContentPartResponse } from '../../api/types/TextContentPart';
import type { TextContentPartType } from './TextContentPartType';

export const TextContentPart: core.serialization.Schema<
  TextContentPart.Raw,
  ElevenLabs.TextContentPart
> = textContentPartResponse as unknown as core.serialization.Schema<
  TextContentPart.Raw,
  ElevenLabs.TextContentPart
>;

export declare namespace TextContentPart {
  export interface Raw {
    type: TextContentPartType.Raw;
    text: string;
  }
}
