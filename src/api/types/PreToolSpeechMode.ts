import * as core from '../../core';

export const PreToolSpeechMode = {
  Auto: 'auto',
  Force: 'force',
  Off: 'off',
} as const;

export type PreToolSpeechMode = (typeof PreToolSpeechMode)[keyof typeof PreToolSpeechMode];

export const preToolSpeechMode: core.serialization.Schema<any, PreToolSpeechMode> =
  core.serialization.enum_(['auto', 'force', 'off']);
