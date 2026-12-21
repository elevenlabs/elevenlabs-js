import * as core from '../../core';

export const ClientToolCallType = {
  ClientToolCall: 'client_tool_call',
} as const;

export type ClientToolCallType = (typeof ClientToolCallType)[keyof typeof ClientToolCallType];

export const clientToolCallType: core.serialization.Schema<any, ClientToolCallType> =
  core.serialization.stringLiteral('client_tool_call');
