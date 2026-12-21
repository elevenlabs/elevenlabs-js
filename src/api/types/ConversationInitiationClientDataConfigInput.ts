import * as core from '../../core';
import {
  ConversationConfigClientOverrideConfigInput,
  conversationConfigClientOverrideConfigInput,
} from './ConversationConfigClientOverrideConfigInput';

export interface ConversationInitiationClientDataConfigInput {
  conversationConfigOverride?: ConversationConfigClientOverrideConfigInput;
  /** Whether to include custom LLM extra body */
  customLlmExtraBody?: boolean;
  /** Whether to enable conversation initiation client data from webhooks */
  enableConversationInitiationClientDataFromWebhook?: boolean;
  /** Whether clients may pass starting_workflow_node_id in initiation client data; if false, sending it fails conversation start. */
  enableStartingWorkflowNodeIdFromClient?: boolean;
  /** Whether clients may pass procedure_ids and start_procedure_ids in initiation client data. procedure_ids selects which of the agent's procedures are available. start_procedure_ids starts free-form procedures when the conversation starts. If false, sending either field fails conversation start. */
  enableProcedureIdsFromClient?: boolean;
}
/**
 * zurg schema for the ConversationInitiationClientDataConfigInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationInitiationClientDataConfigInput: core.serialization.Schema<
  any,
  ConversationInitiationClientDataConfigInput
> = core.serialization.object({
  conversationConfigOverride: core.serialization.property(
    'conversation_config_override',
    core.serialization.lazy(() => conversationConfigClientOverrideConfigInput).optional(),
  ),
  customLlmExtraBody: core.serialization.property(
    'custom_llm_extra_body',
    core.serialization.boolean().optional(),
  ),
  enableConversationInitiationClientDataFromWebhook: core.serialization.property(
    'enable_conversation_initiation_client_data_from_webhook',
    core.serialization.boolean().optional(),
  ),
  enableStartingWorkflowNodeIdFromClient: core.serialization.property(
    'enable_starting_workflow_node_id_from_client',
    core.serialization.boolean().optional(),
  ),
  enableProcedureIdsFromClient: core.serialization.property(
    'enable_procedure_ids_from_client',
    core.serialization.boolean().optional(),
  ),
});
export const conversationInitiationClientDataConfigInputResponse =
  conversationInitiationClientDataConfigInput;
export const conversationInitiationClientDataConfigInputRequest =
  conversationInitiationClientDataConfigInput;
