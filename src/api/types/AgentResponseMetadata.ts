import * as core from '../../core';
import {
  AgentResponseMetadataAgentResponseMetadataEvent,
  agentResponseMetadataAgentResponseMetadataEvent,
} from './AgentResponseMetadataAgentResponseMetadataEvent';
import { AgentResponseMetadataType, agentResponseMetadataType } from './AgentResponseMetadataType';

export interface AgentResponseMetadata {
  agentResponseMetadataEvent: AgentResponseMetadataAgentResponseMetadataEvent;
  type?: AgentResponseMetadataType;
}
/**
 * zurg schema for the AgentResponseMetadata model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentResponseMetadata: core.serialization.Schema<any, AgentResponseMetadata> =
  core.serialization.object({
    agentResponseMetadataEvent: core.serialization.property(
      'agent_response_metadata_event',
      core.serialization.lazy(() => agentResponseMetadataAgentResponseMetadataEvent),
    ),
    type: core.serialization.lazy(() => agentResponseMetadataType).optional(),
  });
export const agentResponseMetadataResponse = agentResponseMetadata;
export const agentResponseMetadataRequest = agentResponseMetadata;
