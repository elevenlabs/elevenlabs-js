import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentToolRequestStreamedEventRequest,
  agentToolRequestStreamedEventResponse,
} from '../../api/types/AgentToolRequestStreamedEvent';
import type { AgentToolRequestClientEventData } from './AgentToolRequestClientEventData';

export const AgentToolRequestStreamedEvent: core.serialization.Schema<
  AgentToolRequestStreamedEvent.Raw,
  ElevenLabs.AgentToolRequestStreamedEvent
> = agentToolRequestStreamedEventResponse;

export declare namespace AgentToolRequestStreamedEvent {
  export interface Raw {
    agent_tool_request: AgentToolRequestClientEventData.Raw;
  }
}
