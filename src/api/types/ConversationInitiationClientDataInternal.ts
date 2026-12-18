import * as core from '../../core';
import {
  ConversationConfigClientOverrideOutput,
  conversationConfigClientOverrideOutput,
} from './ConversationConfigClientOverrideOutput';
import {
  ConversationInitiationSourceInfo,
  conversationInitiationSourceInfo,
} from './ConversationInitiationSourceInfo';
import {
  OrchestratorToolMockBehaviorConfig,
  orchestratorToolMockBehaviorConfig,
} from './OrchestratorToolMockBehaviorConfig';
import {
  ToolResponseMockConfigOutput,
  toolResponseMockConfigOutput,
} from './ToolResponseMockConfigOutput';

export interface ConversationInitiationClientDataInternal {
  conversationConfigOverride?: ConversationConfigClientOverrideOutput;
  customLlmExtraBody?: Record<string, unknown>;
  /** ID of the end user participating in this conversation (for agent owner's user identification) */
  userId?: string;
  /** Information about the source of conversation initiation */
  sourceInfo?: ConversationInitiationSourceInfo;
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
  /** Orchestrator-side config: tools are identified by resolved names. */
  toolMockConfig?: OrchestratorToolMockBehaviorConfig;
  /** Per-tool response mock overrides keyed by resolved tool name, applied ahead of the tool's shared mocks. Used for test-specific mocks. */
  toolMockOverrides?: Record<string, ToolResponseMockConfigOutput[]>;
}
/**
 * zurg schema for the ConversationInitiationClientDataInternal model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationInitiationClientDataInternal: core.serialization.Schema<
  any,
  ConversationInitiationClientDataInternal
> = core.serialization.object({
  conversationConfigOverride: core.serialization.property(
    'conversation_config_override',
    core.serialization.lazy(() => conversationConfigClientOverrideOutput).optional(),
  ),
  customLlmExtraBody: core.serialization.property(
    'custom_llm_extra_body',
    core.serialization.record(core.serialization.string(), core.serialization.unknown()).optional(),
  ),
  userId: core.serialization.property('user_id', core.serialization.string().optional()),
  sourceInfo: core.serialization.property(
    'source_info',
    core.serialization.lazy(() => conversationInitiationSourceInfo).optional(),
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
  toolMockConfig: core.serialization.property(
    'tool_mock_config',
    core.serialization.lazy(() => orchestratorToolMockBehaviorConfig).optional(),
  ),
  toolMockOverrides: core.serialization.property(
    'tool_mock_overrides',
    core.serialization
      .record(
        core.serialization.string(),
        core.serialization.list(core.serialization.lazy(() => toolResponseMockConfigOutput)),
      )
      .optional(),
  ),
});
export const conversationInitiationClientDataInternalResponse =
  conversationInitiationClientDataInternal;
export const conversationInitiationClientDataInternalRequest =
  conversationInitiationClientDataInternal;
