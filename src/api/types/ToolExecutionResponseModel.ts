import * as core from '../../core';
import {
  ToolExecutionResponseModelToolCallDetails,
  toolExecutionResponseModelToolCallDetails,
} from './ToolExecutionResponseModelToolCallDetails';

export interface ToolExecutionResponseModel {
  /** The ID of the tool that was executed */
  toolId: string;
  /** The request/call ID associated with this tool execution */
  toolRequestId: string;
  /** The ID of the conversation where the tool was executed */
  conversationId: string;
  /** The ID of the agent that ran the tool */
  agentId: string;
  /** The branch ID if the agent has branches */
  branchId?: string;
  /** Unix timestamp when the tool was executed */
  timestamp: number;
  /** How long the tool execution took */
  latencySecs: number;
  /** Whether the tool execution failed */
  isError?: boolean;
  /** LLM-extracted parameters sent to the tool (JSON string) */
  requestPayload?: string;
  /** Response returned by the tool */
  responsePayload?: string;
  /** Error message if the tool execution failed */
  errorMessage?: string;
  /** Error category (internal, customer_config, customer_auth, external_server, external_client, client_timeout, unknown) */
  errorType?: string;
  id: string;
  toolCallDetails?: ToolExecutionResponseModelToolCallDetails;
}
/**
 * zurg schema for the ToolExecutionResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const toolExecutionResponseModel: core.serialization.Schema<
  any,
  ToolExecutionResponseModel
> = core.serialization.object({
  toolId: core.serialization.property('tool_id', core.serialization.string()),
  toolRequestId: core.serialization.property('tool_request_id', core.serialization.string()),
  conversationId: core.serialization.property('conversation_id', core.serialization.string()),
  agentId: core.serialization.property('agent_id', core.serialization.string()),
  branchId: core.serialization.property('branch_id', core.serialization.string().optional()),
  timestamp: core.serialization.number(),
  latencySecs: core.serialization.property('latency_secs', core.serialization.number()),
  isError: core.serialization.property('is_error', core.serialization.boolean().optional()),
  requestPayload: core.serialization.property(
    'request_payload',
    core.serialization.string().optional(),
  ),
  responsePayload: core.serialization.property(
    'response_payload',
    core.serialization.string().optional(),
  ),
  errorMessage: core.serialization.property(
    'error_message',
    core.serialization.string().optional(),
  ),
  errorType: core.serialization.property('error_type', core.serialization.string().optional()),
  id: core.serialization.string(),
  toolCallDetails: core.serialization.property(
    'tool_call_details',
    core.serialization.lazy(() => toolExecutionResponseModelToolCallDetails).optional(),
  ),
});
export const toolExecutionResponseModelResponse = toolExecutionResponseModel;
export const toolExecutionResponseModelRequest = toolExecutionResponseModel;
