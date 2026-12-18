import * as core from '../../core';
import {
  AgentResponseCompleteAgentResponseCompleteEvent,
  agentResponseCompleteAgentResponseCompleteEvent,
} from './AgentResponseCompleteAgentResponseCompleteEvent';
import { AgentResponseCompleteType, agentResponseCompleteType } from './AgentResponseCompleteType';

export interface AgentResponseComplete {
  agentResponseCompleteEvent: AgentResponseCompleteAgentResponseCompleteEvent;
  type?: AgentResponseCompleteType;
}
/**
 * zurg schema for the AgentResponseComplete model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentResponseComplete: core.serialization.Schema<any, AgentResponseComplete> =
  core.serialization.object({
    agentResponseCompleteEvent: core.serialization.property(
      'agent_response_complete_event',
      core.serialization.lazy(() => agentResponseCompleteAgentResponseCompleteEvent),
    ),
    type: core.serialization.lazy(() => agentResponseCompleteType).optional(),
  });
export const agentResponseCompleteResponse = agentResponseComplete;
export const agentResponseCompleteRequest = agentResponseComplete;
