import * as core from '../../core';

export const ClientToolCallRequiredActionType = {
  ClientToolCall: 'client_tool_call',
} as const;

export type ClientToolCallRequiredActionType =
  (typeof ClientToolCallRequiredActionType)[keyof typeof ClientToolCallRequiredActionType];

export const clientToolCallRequiredActionType: core.serialization.Schema<
  any,
  ClientToolCallRequiredActionType
> = core.serialization.stringLiteral('client_tool_call');
