import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentToolResponseStreamedEventRequest,
  agentToolResponseStreamedEventResponse,
} from '../../api/types/AgentToolResponseStreamedEvent';
import type { AgentToolResponseClientEventData } from './AgentToolResponseClientEventData';

export const AgentToolResponseStreamedEvent: core.serialization.Schema<
  AgentToolResponseStreamedEvent.Raw,
  ElevenLabs.AgentToolResponseStreamedEvent
> = agentToolResponseStreamedEventResponse;

export declare namespace AgentToolResponseStreamedEvent {
  export interface Raw {
    agent_tool_response: AgentToolResponseClientEventData.Raw;
  }
}
