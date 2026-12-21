import * as core from '../../core';

export const McpServerTransport = {
  Sse: 'SSE',
  StreamableHttp: 'STREAMABLE_HTTP',
} as const;

export type McpServerTransport = (typeof McpServerTransport)[keyof typeof McpServerTransport];

export const mcpServerTransport: core.serialization.Schema<any, McpServerTransport> =
  core.serialization.enum_(['SSE', 'STREAMABLE_HTTP']);
