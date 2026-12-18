import { ConversationalConfig, conversationalConfig } from '../../../../types/ConversationalConfig';
import {
  AgentPlatformSettingsRequestModel,
  agentPlatformSettingsRequestModel,
} from '../../../../types/AgentPlatformSettingsRequestModel';
import {
  AgentWorkflowRequestModel,
  agentWorkflowRequestModel,
} from '../../../../types/AgentWorkflowRequestModel';
import { ProcedureVersionRef, procedureVersionRef } from '../../../../types/ProcedureVersionRef';

export interface UpdateAgentRequest {
  /** Deprecated: all agents are versioned. This parameter is ignored. */
  enableVersioningIfNotEnabled?: boolean;
  /** The ID of the branch to use */
  branchId?: string;
  /** Whether to include the workflow nodes and edges generated from structured procedures. When false, the workflow contains only authored elements. */
  includeProcedureGeneratedWorkflowElements?: boolean;
  conversationConfig?: ConversationalConfig;
  platformSettings?: AgentPlatformSettingsRequestModel;
  workflow?: AgentWorkflowRequestModel;
  /** A name to make the agent easier to find */
  name?: string;
  /** Tags to help classify and filter the agent */
  tags?: string[];
  /** Description for this version when publishing changes (only applicable for versioned agents) */
  versionDescription?: string;
  /** Procedure versions to publish, keyed by procedure_id. When provided, this map replaces the procedures from the current draft or branch tip. When omitted or null, unpublished procedure edits are used if present; otherwise, the branch tip's procedures are retained. Pass an empty object to remove all procedures. */
  procedures?: Record<string, ProcedureVersionRef>;
}
