import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  promptAgentApiModelInputRequest,
  promptAgentApiModelInputResponse,
} from '../../api/types/PromptAgentApiModelInput';
import type { BuiltInToolsInput } from './BuiltInToolsInput';
import type { CustomLlm } from './CustomLlm';
import type { KnowledgeBaseLocator } from './KnowledgeBaseLocator';
import type { Llm } from './Llm';
import type { LlmReasoningEffort } from './LlmReasoningEffort';
import type { LlmServiceTier } from './LlmServiceTier';
import type { PromptAgentApiModelInputBackupLlmConfig } from './PromptAgentApiModelInputBackupLlmConfig';
import type { PromptAgentApiModelInputToolsItem } from './PromptAgentApiModelInputToolsItem';
import type { RagConfigInput } from './RagConfigInput';

export const PromptAgentApiModelInput: core.serialization.Schema<
  PromptAgentApiModelInput.Raw,
  ElevenLabs.PromptAgentApiModelInput
> = promptAgentApiModelInputResponse;

export declare namespace PromptAgentApiModelInput {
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
    built_in_tools?: BuiltInToolsInput.Raw | null;
    enable_parallel_tool_calls?: boolean | null;
    mcp_server_ids?: string[] | null;
    native_mcp_server_ids?: string[] | null;
    knowledge_base?: KnowledgeBaseLocator.Raw[] | null;
    custom_llm?: CustomLlm.Raw | null;
    ignore_default_personality?: boolean | null;
    rag?: RagConfigInput.Raw | null;
    timezone?: string | null;
    backup_llm_config?: PromptAgentApiModelInputBackupLlmConfig.Raw | null;
    cascade_timeout_seconds?: number | null;
    tools?: PromptAgentApiModelInputToolsItem.Raw[] | null;
  }
}
