import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  promptAgentApiModelOutputRequest,
  promptAgentApiModelOutputResponse,
} from '../../api/types/PromptAgentApiModelOutput';
import type { BuiltInToolsOutput } from './BuiltInToolsOutput';
import type { CustomLlm } from './CustomLlm';
import type { KnowledgeBaseLocator } from './KnowledgeBaseLocator';
import type { Llm } from './Llm';
import type { LlmReasoningEffort } from './LlmReasoningEffort';
import type { LlmServiceTier } from './LlmServiceTier';
import type { PromptAgentApiModelOutputBackupLlmConfig } from './PromptAgentApiModelOutputBackupLlmConfig';
import type { PromptAgentApiModelOutputToolsItem } from './PromptAgentApiModelOutputToolsItem';
import type { RagConfigOutput } from './RagConfigOutput';

export const PromptAgentApiModelOutput: core.serialization.Schema<
  PromptAgentApiModelOutput.Raw,
  ElevenLabs.PromptAgentApiModelOutput
> = promptAgentApiModelOutputResponse;

export declare namespace PromptAgentApiModelOutput {
  export interface Raw {
    prompt?: string | null;
    llm?: Llm.Raw | null;
    reasoning_effort?: LlmReasoningEffort.Raw | null;
    service_tier?: LlmServiceTier.Raw | null;
    thinking_budget?: number | null;
    enable_reasoning_summary?: boolean | null;
    temperature?: number | null;
    max_tokens?: number | null;
    tool_ids?: string[] | null;
    tool_ids_strict?: boolean | null;
    built_in_tools?: BuiltInToolsOutput.Raw | null;
    enable_parallel_tool_calls?: boolean | null;
    mcp_server_ids?: string[] | null;
    native_mcp_server_ids?: string[] | null;
    knowledge_base?: KnowledgeBaseLocator.Raw[] | null;
    custom_llm?: CustomLlm.Raw | null;
    ignore_default_personality?: boolean | null;
    rag?: RagConfigOutput.Raw | null;
    timezone?: string | null;
    backup_llm_config?: PromptAgentApiModelOutputBackupLlmConfig.Raw | null;
    cascade_timeout_seconds?: number | null;
    tools?: PromptAgentApiModelOutputToolsItem.Raw[] | null;
  }
}
