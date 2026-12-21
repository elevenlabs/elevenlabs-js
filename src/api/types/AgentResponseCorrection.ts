import * as core from '../../core';
import {
  AgentResponseCorrectionAgentResponseCorrectionEvent,
  agentResponseCorrectionAgentResponseCorrectionEvent,
} from './AgentResponseCorrectionAgentResponseCorrectionEvent';
import {
  AgentResponseCorrectionType,
  agentResponseCorrectionType,
} from './AgentResponseCorrectionType';

export interface AgentResponseCorrection {
  agentResponseCorrectionEvent: AgentResponseCorrectionAgentResponseCorrectionEvent;
  type?: AgentResponseCorrectionType;
}
/**
 * zurg schema for the AgentResponseCorrection model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentResponseCorrection: core.serialization.Schema<any, AgentResponseCorrection> =
  core.serialization.object({
    agentResponseCorrectionEvent: core.serialization.property(
      'agent_response_correction_event',
      core.serialization.lazy(() => agentResponseCorrectionAgentResponseCorrectionEvent),
    ),
    type: core.serialization.lazy(() => agentResponseCorrectionType).optional(),
  });
export const agentResponseCorrectionResponse = agentResponseCorrection;
export const agentResponseCorrectionRequest = agentResponseCorrection;
