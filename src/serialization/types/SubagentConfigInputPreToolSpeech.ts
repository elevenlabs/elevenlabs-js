import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { subagentConfigInputPreToolSpeech } from '../../api/types/SubagentConfigInputPreToolSpeech';

export const SubagentConfigInputPreToolSpeech: core.serialization.Schema<
  SubagentConfigInputPreToolSpeech.Raw,
  ElevenLabs.SubagentConfigInputPreToolSpeech
> = subagentConfigInputPreToolSpeech;

export declare namespace SubagentConfigInputPreToolSpeech {
  export type Raw = 'force' | 'off';
}
