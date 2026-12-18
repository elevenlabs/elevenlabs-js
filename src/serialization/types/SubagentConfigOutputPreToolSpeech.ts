import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { subagentConfigOutputPreToolSpeech } from '../../api/types/SubagentConfigOutputPreToolSpeech';

export const SubagentConfigOutputPreToolSpeech: core.serialization.Schema<
  SubagentConfigOutputPreToolSpeech.Raw,
  ElevenLabs.SubagentConfigOutputPreToolSpeech
> = subagentConfigOutputPreToolSpeech;

export declare namespace SubagentConfigOutputPreToolSpeech {
  export type Raw = 'force' | 'off';
}
