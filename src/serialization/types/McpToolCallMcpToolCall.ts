import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  mcpToolCallMcpToolCallRequest,
  mcpToolCallMcpToolCallResponse,
} from '../../api/types/McpToolCallMcpToolCall';
import type { AwaitingApproval } from './AwaitingApproval';
import type { Failure } from './Failure';
import type { Loading } from './Loading';
import type { Success } from './Success';

export const McpToolCallMcpToolCall: core.serialization.Schema<
  McpToolCallMcpToolCall.Raw,
  ElevenLabs.McpToolCallMcpToolCall
> = mcpToolCallMcpToolCallResponse;

export declare namespace McpToolCallMcpToolCall {
  export type Raw = Loading.Raw | AwaitingApproval.Raw | Success.Raw | Failure.Raw;
}
