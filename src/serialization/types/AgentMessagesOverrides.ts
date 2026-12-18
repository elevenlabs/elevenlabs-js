import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentMessagesOverridesRequest,
  agentMessagesOverridesResponse,
} from '../../api/types/AgentMessagesOverrides';
import type { Llm } from './Llm';

export const AgentMessagesOverrides: core.serialization.Schema<
  AgentMessagesOverrides.Raw,
  ElevenLabs.AgentMessagesOverrides
> = agentMessagesOverridesResponse;

export declare namespace AgentMessagesOverrides {
  export interface Raw {
    prompt?: string | null;
    llm?: Llm.Raw | null;
    language?: string | null;
    tool_ids?: string[] | null;
    native_mcp_server_ids?: string[] | null;
    knowledge_base_ids?: string[] | null;
    procedure_ids?: string[] | null;
    custom_llm_extra_body?: Record<string, unknown> | null;
  }
}
