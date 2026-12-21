import * as core from '../../core';

export const ClientToolResultItemType = {
  ClientToolResult: 'client_tool_result',
} as const;

export type ClientToolResultItemType =
  (typeof ClientToolResultItemType)[keyof typeof ClientToolResultItemType];

export const clientToolResultItemType: core.serialization.Schema<any, ClientToolResultItemType> =
  core.serialization.stringLiteral('client_tool_result');
