import * as core from '../../core';
import { StreamEndedEvent as _StreamEndedEvent, streamEndedEvent } from './StreamEndedEvent';
import {
  AgentChatResponsePartClientEvent as _AgentChatResponsePartClientEvent,
  agentChatResponsePartClientEvent,
} from './AgentChatResponsePartClientEvent';
import {
  AgentReasoningResponsePartClientEvent as _AgentReasoningResponsePartClientEvent,
  agentReasoningResponsePartClientEvent,
} from './AgentReasoningResponsePartClientEvent';
import {
  AgentResponseClientEvent as _AgentResponseClientEvent,
  agentResponseClientEvent,
} from './AgentResponseClientEvent';
import {
  AgentToolRequestStreamedEvent as _AgentToolRequestStreamedEvent,
  agentToolRequestStreamedEvent,
} from './AgentToolRequestStreamedEvent';
import {
  AgentToolResponseStreamedEvent as _AgentToolResponseStreamedEvent,
  agentToolResponseStreamedEvent,
} from './AgentToolResponseStreamedEvent';
import {
  ClientToolCallEvent as _ClientToolCallEvent,
  clientToolCallEvent,
} from './ClientToolCallEvent';
import {
  ContextUsageClientEvent as _ContextUsageClientEvent,
  contextUsageClientEvent,
} from './ContextUsageClientEvent';
import {
  McpToolCallClientEvent as _McpToolCallClientEvent,
  mcpToolCallClientEvent,
} from './McpToolCallClientEvent';
import {
  AgentToolResponseFullPayloadStreamedEvent as _AgentToolResponseFullPayloadStreamedEvent,
  agentToolResponseFullPayloadStreamedEvent,
} from './AgentToolResponseFullPayloadStreamedEvent';
import {
  AgentResponseMetadataStreamedEvent as _AgentResponseMetadataStreamedEvent,
  agentResponseMetadataStreamedEvent,
} from './AgentResponseMetadataStreamedEvent';

export type StreamEnvelopeEvent =
  | StreamEnvelopeEvent.StreamEnded
  | StreamEnvelopeEvent.AgentChatResponsePart
  | StreamEnvelopeEvent.AgentReasoningResponsePart
  | StreamEnvelopeEvent.AgentResponse
  | StreamEnvelopeEvent.AgentToolRequest
  | StreamEnvelopeEvent.AgentToolResponse
  | StreamEnvelopeEvent.ClientToolCall
  | StreamEnvelopeEvent.ContextUsage
  | StreamEnvelopeEvent.McpToolCall
  | StreamEnvelopeEvent.AgentToolResponseFullPayload
  | StreamEnvelopeEvent.AgentResponseMetadata;

export namespace StreamEnvelopeEvent {
  export interface StreamEnded extends _StreamEndedEvent {
    type: 'stream_ended';
  }
  export interface AgentChatResponsePart extends _AgentChatResponsePartClientEvent {
    type: 'agent_chat_response_part';
  }
  export interface AgentReasoningResponsePart extends _AgentReasoningResponsePartClientEvent {
    type: 'agent_reasoning_response_part';
  }
  export interface AgentResponse extends _AgentResponseClientEvent {
    type: 'agent_response';
  }
  export interface AgentToolRequest extends _AgentToolRequestStreamedEvent {
    type: 'agent_tool_request';
  }
  export interface AgentToolResponse extends _AgentToolResponseStreamedEvent {
    type: 'agent_tool_response';
  }
  export interface ClientToolCall extends _ClientToolCallEvent {
    type: 'client_tool_call';
  }
  export interface ContextUsage extends _ContextUsageClientEvent {
    type: 'context_usage';
  }
  export interface McpToolCall extends _McpToolCallClientEvent {
    type: 'mcp_tool_call';
  }
  export interface AgentToolResponseFullPayload extends _AgentToolResponseFullPayloadStreamedEvent {
    type: 'agent_tool_response_full_payload';
  }
  export interface AgentResponseMetadata extends _AgentResponseMetadataStreamedEvent {
    type: 'agent_response_metadata';
  }
  export type Request =
    | StreamEnvelopeEvent.StreamEnded
    | StreamEnvelopeEvent.AgentChatResponsePart
    | StreamEnvelopeEvent.AgentReasoningResponsePart
    | StreamEnvelopeEvent.AgentResponse
    | StreamEnvelopeEvent.AgentToolRequest
    | StreamEnvelopeEvent.AgentToolResponse
    | StreamEnvelopeEvent.ClientToolCall
    | StreamEnvelopeEvent.ContextUsage
    | StreamEnvelopeEvent.McpToolCall
    | StreamEnvelopeEvent.AgentToolResponseFullPayload
    | StreamEnvelopeEvent.AgentResponseMetadata;
}

export const streamEnvelopeEvent: core.serialization.Schema<any, StreamEnvelopeEvent> =
  core.serialization.union(core.serialization.discriminant('type', 'type'), {
    stream_ended: core.serialization.lazyObject(
      () => streamEndedEvent as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    agent_chat_response_part: core.serialization.lazyObject(
      () =>
        agentChatResponsePartClientEvent as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    agent_reasoning_response_part: core.serialization.lazyObject(
      () =>
        agentReasoningResponsePartClientEvent as unknown as core.serialization.ObjectSchema<
          any,
          any
        >,
    ),
    agent_response: core.serialization.lazyObject(
      () => agentResponseClientEvent as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    agent_tool_request: core.serialization.lazyObject(
      () => agentToolRequestStreamedEvent as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    agent_tool_response: core.serialization.lazyObject(
      () => agentToolResponseStreamedEvent as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    client_tool_call: core.serialization.lazyObject(
      () => clientToolCallEvent as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    context_usage: core.serialization.lazyObject(
      () => contextUsageClientEvent as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    mcp_tool_call: core.serialization.lazyObject(
      () => mcpToolCallClientEvent as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    agent_tool_response_full_payload: core.serialization.lazyObject(
      () =>
        agentToolResponseFullPayloadStreamedEvent as unknown as core.serialization.ObjectSchema<
          any,
          any
        >,
    ),
    agent_response_metadata: core.serialization.lazyObject(
      () =>
        agentResponseMetadataStreamedEvent as unknown as core.serialization.ObjectSchema<any, any>,
    ),
  });
export const streamEnvelopeEventResponse = streamEnvelopeEvent;
export const streamEnvelopeEventRequest = streamEnvelopeEvent;
