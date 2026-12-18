import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentResponseClientEventRequest,
  agentResponseClientEventResponse,
} from '../../api/types/AgentResponseClientEvent';
import type { AgentResponseClientEventData } from './AgentResponseClientEventData';

export const AgentResponseClientEvent: core.serialization.Schema<
  AgentResponseClientEvent.Raw,
  ElevenLabs.AgentResponseClientEvent
> = agentResponseClientEventResponse;

export declare namespace AgentResponseClientEvent {
  export interface Raw {
    agent_response_event: AgentResponseClientEventData.Raw;
  }
}
