import * as core from '../../core';
import {
  ConversationInitiationClientDataConversationConfigOverride,
  conversationInitiationClientDataConversationConfigOverride,
} from './ConversationInitiationClientDataConversationConfigOverride';
import {
  ConversationInitiationClientDataSourceInfo,
  conversationInitiationClientDataSourceInfo,
} from './ConversationInitiationClientDataSourceInfo';
import {
  ConversationInitiationClientDataType,
  conversationInitiationClientDataType,
} from './ConversationInitiationClientDataType';

export interface ConversationInitiationClientData {
  conversationConfigOverride?: ConversationInitiationClientDataConversationConfigOverride;
  customLlmExtraBody?: Record<string, unknown>;
  /** ID of the end user participating in this conversation (for agent owner's user identification) */
  userId?: string;
  /** Information about the source of conversation initiation */
  sourceInfo?: ConversationInitiationClientDataSourceInfo;
  /** ID of the agent branch to use for this conversation */
  branchId?: string;
  /** Environment to use for resolving environment variables */
  environment?: string;
  /** If set, start the workflow at this node id instead of the default entry */
  startingWorkflowNodeId?: string;
  /** If set, only these procedures are available to the starting agent. Each ID must be attached to that agent; unknown IDs fail conversation start. An empty list disables all of that agent's procedures. Not applied after an agent transfer. Requires enable_procedure_ids_from_client. */
  procedureIds?: string[];
  /** If set, these free-form procedures start when the conversation starts. Accepts at most five IDs. Each ID must be available after procedure_ids is applied. Unknown IDs and structured procedures fail conversation start. Requires enable_procedure_ids_from_client. */
  startProcedureIds?: string[];
  dynamicVariables?: Record<string, unknown>;
  type?: ConversationInitiationClientDataType;
}
/**
 * zurg schema for the ConversationInitiationClientData model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationInitiationClientData: core.serialization.Schema<
  any,
  ConversationInitiationClientData
> = core.serialization.object({
  conversationConfigOverride: core.serialization.property(
    'conversation_config_override',
    core.serialization
      .lazy(() => conversationInitiationClientDataConversationConfigOverride)
      .optional(),
  ),
  customLlmExtraBody: core.serialization.property(
    'custom_llm_extra_body',
    core.serialization.record(core.serialization.string(), core.serialization.unknown()).optional(),
  ),
  userId: core.serialization.property('user_id', core.serialization.string().optional()),
  sourceInfo: core.serialization.property(
    'source_info',
    core.serialization.lazy(() => conversationInitiationClientDataSourceInfo).optional(),
  ),
  branchId: core.serialization.property('branch_id', core.serialization.string().optional()),
  environment: core.serialization.string().optional(),
  startingWorkflowNodeId: core.serialization.property(
    'starting_workflow_node_id',
    core.serialization.string().optional(),
  ),
  procedureIds: core.serialization.property(
    'procedure_ids',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  startProcedureIds: core.serialization.property(
    'start_procedure_ids',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  dynamicVariables: core.serialization.property(
    'dynamic_variables',
    core.serialization.record(core.serialization.string(), core.serialization.unknown()).optional(),
  ),
  type: core.serialization.lazy(() => conversationInitiationClientDataType).optional(),
});
export const conversationInitiationClientDataResponse = conversationInitiationClientData;
export const conversationInitiationClientDataRequest = conversationInitiationClientData;
