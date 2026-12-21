import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { ttsModelFamily } from '../../api/types/TtsModelFamily';

export const TtsModelFamily: core.serialization.Schema<
  TtsModelFamily.Raw,
  ElevenLabs.TtsModelFamily
> = ttsModelFamily;

export declare namespace TtsModelFamily {
  export type Raw = 'turbo' | 'flash' | 'multilingual' | 'v3_conversational' | 'v4' | 'v4_turbo';
}
