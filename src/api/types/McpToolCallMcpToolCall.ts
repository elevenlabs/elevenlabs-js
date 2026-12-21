import * as core from '../../core';
import { Loading, loading } from './Loading';
import { AwaitingApproval, awaitingApproval } from './AwaitingApproval';
import { Success, success } from './Success';
import { Failure, failure } from './Failure';

export type McpToolCallMcpToolCall = Loading | AwaitingApproval | Success | Failure;

export const mcpToolCallMcpToolCall: core.serialization.Schema<any, McpToolCallMcpToolCall> =
  core.serialization.undiscriminatedUnion([
    core.serialization.lazy(() => loading),
    core.serialization.lazy(() => awaitingApproval),
    core.serialization.lazy(() => success),
    core.serialization.lazy(() => failure),
  ]);
export const mcpToolCallMcpToolCallResponse = mcpToolCallMcpToolCall;
export const mcpToolCallMcpToolCallRequest = mcpToolCallMcpToolCall;
