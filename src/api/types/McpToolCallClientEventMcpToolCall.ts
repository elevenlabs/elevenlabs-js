import * as core from '../../core';
import {
  McpToolCallClientEventLoadingData as _McpToolCallClientEventLoadingData,
  mcpToolCallClientEventLoadingData,
} from './McpToolCallClientEventLoadingData';
import {
  McpToolCallClientEventAwaitingApprovalData as _McpToolCallClientEventAwaitingApprovalData,
  mcpToolCallClientEventAwaitingApprovalData,
} from './McpToolCallClientEventAwaitingApprovalData';
import {
  McpToolCallClientEventSuccessData as _McpToolCallClientEventSuccessData,
  mcpToolCallClientEventSuccessData,
} from './McpToolCallClientEventSuccessData';
import {
  McpToolCallClientEventFailureData as _McpToolCallClientEventFailureData,
  mcpToolCallClientEventFailureData,
} from './McpToolCallClientEventFailureData';

export type McpToolCallClientEventMcpToolCall =
  | McpToolCallClientEventMcpToolCall.Loading
  | McpToolCallClientEventMcpToolCall.AwaitingApproval
  | McpToolCallClientEventMcpToolCall.Success
  | McpToolCallClientEventMcpToolCall.Failure;

export namespace McpToolCallClientEventMcpToolCall {
  export interface Loading extends _McpToolCallClientEventLoadingData {
    state: 'loading';
  }
  export interface AwaitingApproval extends _McpToolCallClientEventAwaitingApprovalData {
    state: 'awaiting_approval';
  }
  export interface Success extends _McpToolCallClientEventSuccessData {
    state: 'success';
  }
  export interface Failure extends _McpToolCallClientEventFailureData {
    state: 'failure';
  }
}

export const mcpToolCallClientEventMcpToolCall: core.serialization.Schema<
  any,
  McpToolCallClientEventMcpToolCall
> = core.serialization.union(core.serialization.discriminant('state', 'state'), {
  loading: core.serialization.lazyObject(
    () => mcpToolCallClientEventLoadingData as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  awaiting_approval: core.serialization.lazyObject(
    () =>
      mcpToolCallClientEventAwaitingApprovalData as unknown as core.serialization.ObjectSchema<
        any,
        any
      >,
  ),
  success: core.serialization.lazyObject(
    () => mcpToolCallClientEventSuccessData as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  failure: core.serialization.lazyObject(
    () => mcpToolCallClientEventFailureData as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const mcpToolCallClientEventMcpToolCallResponse = mcpToolCallClientEventMcpToolCall;
export const mcpToolCallClientEventMcpToolCallRequest = mcpToolCallClientEventMcpToolCall;
