import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  toolExecutionResponseModelRequest,
  toolExecutionResponseModelResponse,
} from '../../api/types/ToolExecutionResponseModel';
import type { ToolExecutionResponseModelToolCallDetails } from './ToolExecutionResponseModelToolCallDetails';

export const ToolExecutionResponseModel: core.serialization.Schema<
  ToolExecutionResponseModel.Raw,
  ElevenLabs.ToolExecutionResponseModel
> = toolExecutionResponseModelResponse;

export declare namespace ToolExecutionResponseModel {
  export interface Raw {
    tool_id: string;
    tool_request_id: string;
    conversation_id: string;
    agent_id: string;
    branch_id?: string | null;
    timestamp: number;
    latency_secs: number;
    is_error?: boolean | null;
    request_payload?: string | null;
    response_payload?: string | null;
    error_message?: string | null;
    error_type?: string | null;
    id: string;
    tool_call_details?: ToolExecutionResponseModelToolCallDetails.Raw | null;
  }
}
