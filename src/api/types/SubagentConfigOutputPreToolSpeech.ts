import * as core from '../../core';

export const SubagentConfigOutputPreToolSpeech = {
  Force: 'force',
  Off: 'off',
} as const;

export type SubagentConfigOutputPreToolSpeech =
  (typeof SubagentConfigOutputPreToolSpeech)[keyof typeof SubagentConfigOutputPreToolSpeech];

export const subagentConfigOutputPreToolSpeech: core.serialization.Schema<
  any,
  SubagentConfigOutputPreToolSpeech
> = core.serialization.enum_(['force', 'off']);
