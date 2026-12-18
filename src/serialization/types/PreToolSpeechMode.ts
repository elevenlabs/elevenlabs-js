import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { preToolSpeechMode } from '../../api/types/PreToolSpeechMode';

export const PreToolSpeechMode: core.serialization.Schema<
  PreToolSpeechMode.Raw,
  ElevenLabs.PreToolSpeechMode
> = preToolSpeechMode;

export declare namespace PreToolSpeechMode {
  export type Raw = 'auto' | 'force' | 'off';
}
