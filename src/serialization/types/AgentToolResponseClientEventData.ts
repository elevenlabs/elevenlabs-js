import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentToolResponseClientEventDataRequest,
  agentToolResponseClientEventDataResponse,
} from '../../api/types/AgentToolResponseClientEventData';
import type { AgentToolResponseStatus } from './AgentToolResponseStatus';

export const AgentToolResponseClientEventData: core.serialization.Schema<
  AgentToolResponseClientEventData.Raw,
  ElevenLabs.AgentToolResponseClientEventData
> = agentToolResponseClientEventDataResponse;

export declare namespace AgentToolResponseClientEventData {
  export interface Raw {
    tool_name: string;
    tool_call_id: string;
    tool_type: string;
    is_error: boolean;
    is_blocked?: boolean | null;
    event_id: number;
    is_called: boolean;
    status?: AgentToolResponseStatus.Raw | null;
  }
}
