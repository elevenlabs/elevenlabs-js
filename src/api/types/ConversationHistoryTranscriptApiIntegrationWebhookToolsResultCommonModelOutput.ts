import * as core from '../../core';
import {
  DynamicVariableUpdateCommonModel,
  dynamicVariableUpdateCommonModel,
} from './DynamicVariableUpdateCommonModel';
import {
  ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutputType,
  conversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutputType,
} from './ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutputType';

export interface ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutput {
  requestId: string;
  toolName: string;
  /** ID of the tool that produced this result: a workspace tool ID, 'mcp:<server_id>:<tool_name>' for MCP tools, or '__system_<tool_name>' for system tools. Not set for conversations recorded before tool IDs were tracked. */
  toolId?: string;
  resultValue: string;
  isError: boolean;
  isBlocked: boolean;
  toolHasBeenCalled: boolean;
  toolLatencySecs: number;
  errorType: string;
  rawErrorMessage: string;
  dynamicVariableUpdates: DynamicVariableUpdateCommonModel[];
  type: ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutputType;
  integrationId: string;
  credentialId: string;
  integrationConnectionId: string;
}
/**
 * zurg schema for the ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutput: core.serialization.Schema<
  any,
  ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutput
> = core.serialization.object({
  requestId: core.serialization.property('request_id', core.serialization.string()),
  toolName: core.serialization.property('tool_name', core.serialization.string()),
  toolId: core.serialization.property('tool_id', core.serialization.string().optional()),
  resultValue: core.serialization.property('result_value', core.serialization.string()),
  isError: core.serialization.property('is_error', core.serialization.boolean()),
  isBlocked: core.serialization.property('is_blocked', core.serialization.boolean()),
  toolHasBeenCalled: core.serialization.property(
    'tool_has_been_called',
    core.serialization.boolean(),
  ),
  toolLatencySecs: core.serialization.property('tool_latency_secs', core.serialization.number()),
  errorType: core.serialization.property('error_type', core.serialization.string()),
  rawErrorMessage: core.serialization.property('raw_error_message', core.serialization.string()),
  dynamicVariableUpdates: core.serialization.property(
    'dynamic_variable_updates',
    core.serialization.list(core.serialization.lazy(() => dynamicVariableUpdateCommonModel)),
  ),
  type: core.serialization.lazy(
    () => conversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutputType,
  ),
  integrationId: core.serialization.property('integration_id', core.serialization.string()),
  credentialId: core.serialization.property('credential_id', core.serialization.string()),
  integrationConnectionId: core.serialization.property(
    'integration_connection_id',
    core.serialization.string(),
  ),
});
export const conversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutputResponse =
  conversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutput;
export const conversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutputRequest =
  conversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutput;
