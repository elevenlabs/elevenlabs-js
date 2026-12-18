import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  promptAgentApiModelOverrideConfigRequest,
  promptAgentApiModelOverrideConfigResponse,
} from '../../api/types/PromptAgentApiModelOverrideConfig';

export const PromptAgentApiModelOverrideConfig: core.serialization.Schema<
  PromptAgentApiModelOverrideConfig.Raw,
  ElevenLabs.PromptAgentApiModelOverrideConfig
> = promptAgentApiModelOverrideConfigResponse;

export declare namespace PromptAgentApiModelOverrideConfig {
  export interface Raw {
    prompt?: boolean | null;
    llm?: boolean | null;
    reasoning_effort?: boolean | null;
    tool_ids?: boolean | null;
    tool_ids_strict?: boolean | null;
    native_mcp_server_ids?: boolean | null;
    knowledge_base?: boolean | null;
  }
}
