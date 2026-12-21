import * as core from '../../core';

export const SubagentConfigInputPreToolSpeech = {
  Force: 'force',
  Off: 'off',
} as const;

export type SubagentConfigInputPreToolSpeech =
  (typeof SubagentConfigInputPreToolSpeech)[keyof typeof SubagentConfigInputPreToolSpeech];

export const subagentConfigInputPreToolSpeech: core.serialization.Schema<
  any,
  SubagentConfigInputPreToolSpeech
> = core.serialization.enum_(['force', 'off']);
