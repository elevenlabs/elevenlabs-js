import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { textNormalisationType } from '../../api/types/TextNormalisationType';

export const TextNormalisationType: core.serialization.Schema<
  TextNormalisationType.Raw,
  ElevenLabs.TextNormalisationType
> = textNormalisationType;

export declare namespace TextNormalisationType {
  export type Raw = 'system_prompt' | 'elevenlabs';
}
