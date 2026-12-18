import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentToolResponseFullPayloadClientEventDataRequest,
  agentToolResponseFullPayloadClientEventDataResponse,
} from '../../api/types/AgentToolResponseFullPayloadClientEventData';
import type { AgentToolResponseStatus } from './AgentToolResponseStatus';

export const AgentToolResponseFullPayloadClientEventData: core.serialization.Schema<
  AgentToolResponseFullPayloadClientEventData.Raw,
  ElevenLabs.AgentToolResponseFullPayloadClientEventData
> = agentToolResponseFullPayloadClientEventDataResponse;

export declare namespace AgentToolResponseFullPayloadClientEventData {
  export interface Raw {
    tool_name: string;
    tool_call_id: string;
    tool_type: string;
    is_error: boolean;
    is_blocked?: boolean | null;
    event_id: number;
    is_called: boolean;
    full_tool_result: string;
    truncated?: boolean | null;
    status?: AgentToolResponseStatus.Raw | null;
  }
}
