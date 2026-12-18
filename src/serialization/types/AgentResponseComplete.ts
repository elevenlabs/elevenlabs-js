import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentResponseCompleteRequest,
  agentResponseCompleteResponse,
} from '../../api/types/AgentResponseComplete';
import type { AgentResponseCompleteAgentResponseCompleteEvent } from './AgentResponseCompleteAgentResponseCompleteEvent';
import type { AgentResponseCompleteType } from './AgentResponseCompleteType';

export const AgentResponseComplete: core.serialization.Schema<
  AgentResponseComplete.Raw,
  ElevenLabs.AgentResponseComplete
> = agentResponseCompleteResponse;

export declare namespace AgentResponseComplete {
  export interface Raw {
    agent_response_complete_event: AgentResponseCompleteAgentResponseCompleteEvent.Raw;
    type?: AgentResponseCompleteType.Raw | null;
  }
}
