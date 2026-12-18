import * as core from '../../core';

export const ClientToolResultType = {
  ClientToolResult: 'client_tool_result',
} as const;

export type ClientToolResultType = (typeof ClientToolResultType)[keyof typeof ClientToolResultType];

export const clientToolResultType: core.serialization.Schema<any, ClientToolResultType> =
  core.serialization.stringLiteral('client_tool_result');
