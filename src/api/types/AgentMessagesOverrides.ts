import * as core from '../../core';
import { Llm, llm } from './Llm';

export interface AgentMessagesOverrides {
  /** The prompt for the agent */
  prompt?: string;
  /** The LLM to query with the prompt and the chat history. If using data residency, the LLM must be supported in the data residency environment */
  llm?: Llm;
  /** Language of the agent */
  language?: string;
  /** If set, only these tools are available in the conversation, including tools on workflow nodes. Each ID must be attached to the agent. */
  toolIds?: string[];
  /** If set, the agent uses only these native MCP servers. Each ID must be attached to the agent. */
  nativeMcpServerIds?: string[];
  /** If set, the agent uses only these knowledge base documents. Each ID must be attached to the agent. */
  knowledgeBaseIds?: string[];
  /** If set, only these procedures are available to the starting agent. Each ID must be attached to that agent. An empty list disables all of that agent's procedures. Not applied after an agent transfer. Requires enable_procedure_ids_from_client. */
  procedureIds?: string[];
  /** Extra fields for the request body that goes to the custom LLM. */
  customLlmExtraBody?: Record<string, unknown>;
}
/**
 * zurg schema for the AgentMessagesOverrides model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentMessagesOverrides: core.serialization.Schema<any, AgentMessagesOverrides> =
  core.serialization.object({
    prompt: core.serialization.string().optional(),
    llm: core.serialization.lazy(() => llm).optional(),
    language: core.serialization.string().optional(),
    toolIds: core.serialization.property(
      'tool_ids',
      core.serialization.list(core.serialization.string()).optional(),
    ),
    nativeMcpServerIds: core.serialization.property(
      'native_mcp_server_ids',
      core.serialization.list(core.serialization.string()).optional(),
    ),
    knowledgeBaseIds: core.serialization.property(
      'knowledge_base_ids',
      core.serialization.list(core.serialization.string()).optional(),
    ),
    procedureIds: core.serialization.property(
      'procedure_ids',
      core.serialization.list(core.serialization.string()).optional(),
    ),
    customLlmExtraBody: core.serialization.property(
      'custom_llm_extra_body',
      core.serialization
        .record(core.serialization.string(), core.serialization.unknown())
        .optional(),
    ),
  });
export const agentMessagesOverridesResponse = agentMessagesOverrides;
export const agentMessagesOverridesRequest = agentMessagesOverrides;
