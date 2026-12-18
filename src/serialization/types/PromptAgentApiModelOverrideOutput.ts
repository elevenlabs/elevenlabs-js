import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  promptAgentApiModelOverrideOutputRequest,
  promptAgentApiModelOverrideOutputResponse,
} from '../../api/types/PromptAgentApiModelOverrideOutput';
import type { KnowledgeBaseLocator } from './KnowledgeBaseLocator';
import type { Llm } from './Llm';
import type { LlmReasoningEffort } from './LlmReasoningEffort';

export const PromptAgentApiModelOverrideOutput: core.serialization.Schema<
  PromptAgentApiModelOverrideOutput.Raw,
  ElevenLabs.PromptAgentApiModelOverrideOutput
> = promptAgentApiModelOverrideOutputResponse;

export declare namespace PromptAgentApiModelOverrideOutput {
  export interface Raw {
    prompt?: string | null;
    llm?: Llm.Raw | null;
    reasoning_effort?: LlmReasoningEffort.Raw | null;
    tool_ids?: string[] | null;
    tool_ids_strict?: boolean | null;
    native_mcp_server_ids?: string[] | null;
    knowledge_base?: KnowledgeBaseLocator.Raw[] | null;
  }
}
