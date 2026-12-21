import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentToolRequestClientEventDataRequest,
  agentToolRequestClientEventDataResponse,
} from '../../api/types/AgentToolRequestClientEventData';

export const AgentToolRequestClientEventData: core.serialization.Schema<
  AgentToolRequestClientEventData.Raw,
  ElevenLabs.AgentToolRequestClientEventData
> = agentToolRequestClientEventDataResponse;

export declare namespace AgentToolRequestClientEventData {
  export interface Raw {
    tool_name: string;
    tool_call_id: string;
    tool_type: string;
    event_id: number;
    expects_response: boolean;
    disable_interruptions: boolean;
    response_timeout_secs: number;
    execution_mode: string;
  }
}
