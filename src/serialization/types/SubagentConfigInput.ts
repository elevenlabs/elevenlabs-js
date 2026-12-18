import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  subagentConfigInputRequest,
  subagentConfigInputResponse,
} from '../../api/types/SubagentConfigInput';
import type { SelfSubagent } from './SelfSubagent';
import type { SubAgentInput } from './SubAgentInput';
import type { SubagentConfigInputPreToolSpeech } from './SubagentConfigInputPreToolSpeech';

export const SubagentConfigInput: core.serialization.Schema<
  SubagentConfigInput.Raw,
  ElevenLabs.SubagentConfigInput
> = subagentConfigInputResponse;

export declare namespace SubagentConfigInput {
  export interface Raw {
    agents?: SubAgentInput.Raw[] | null;
    self_subagent?: SelfSubagent.Raw | null;
    pre_tool_speech?: SubagentConfigInputPreToolSpeech.Raw | null;
  }
}
