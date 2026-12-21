import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentToolResponseFullPayloadStreamedEventRequest,
  agentToolResponseFullPayloadStreamedEventResponse,
} from '../../api/types/AgentToolResponseFullPayloadStreamedEvent';
import type { AgentToolResponseFullPayloadClientEventData } from './AgentToolResponseFullPayloadClientEventData';

export const AgentToolResponseFullPayloadStreamedEvent: core.serialization.Schema<
  AgentToolResponseFullPayloadStreamedEvent.Raw,
  ElevenLabs.AgentToolResponseFullPayloadStreamedEvent
> = agentToolResponseFullPayloadStreamedEventResponse;

export declare namespace AgentToolResponseFullPayloadStreamedEvent {
  export interface Raw {
    agent_tool_response_full_payload: AgentToolResponseFullPayloadClientEventData.Raw;
  }
}
