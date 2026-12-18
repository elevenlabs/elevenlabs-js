import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { textContentPartType } from '../../api/types/TextContentPartType';

export const TextContentPartType: core.serialization.Schema<
  TextContentPartType.Raw,
  ElevenLabs.TextContentPartType
> = textContentPartType;

export declare namespace TextContentPartType {
  export type Raw = 'text';
}
