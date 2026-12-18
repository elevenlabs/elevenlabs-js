import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  mcpToolCallClientEventMcpToolCallRequest,
  mcpToolCallClientEventMcpToolCallResponse,
} from '../../api/types/McpToolCallClientEventMcpToolCall';
import type { McpToolCallClientEventAwaitingApprovalData as _McpToolCallClientEventAwaitingApprovalData } from './McpToolCallClientEventAwaitingApprovalData';
import type { McpToolCallClientEventFailureData as _McpToolCallClientEventFailureData } from './McpToolCallClientEventFailureData';
import type { McpToolCallClientEventLoadingData as _McpToolCallClientEventLoadingData } from './McpToolCallClientEventLoadingData';
import type { McpToolCallClientEventSuccessData as _McpToolCallClientEventSuccessData } from './McpToolCallClientEventSuccessData';

export const McpToolCallClientEventMcpToolCall: core.serialization.Schema<
  McpToolCallClientEventMcpToolCall.Raw,
  ElevenLabs.McpToolCallClientEventMcpToolCall
> = mcpToolCallClientEventMcpToolCallResponse;

export declare namespace McpToolCallClientEventMcpToolCall {
  export type Raw =
    | McpToolCallClientEventMcpToolCall.Loading
    | McpToolCallClientEventMcpToolCall.AwaitingApproval
    | McpToolCallClientEventMcpToolCall.Success
    | McpToolCallClientEventMcpToolCall.Failure;

  export interface Loading extends _McpToolCallClientEventLoadingData.Raw {
    state: 'loading';
  }
  export interface AwaitingApproval extends _McpToolCallClientEventAwaitingApprovalData.Raw {
    state: 'awaiting_approval';
  }
  export interface Success extends _McpToolCallClientEventSuccessData.Raw {
    state: 'success';
  }
  export interface Failure extends _McpToolCallClientEventFailureData.Raw {
    state: 'failure';
  }
}
