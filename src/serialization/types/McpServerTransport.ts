import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { mcpServerTransport } from '../../api/types/McpServerTransport';

export const McpServerTransport: core.serialization.Schema<
  McpServerTransport.Raw,
  ElevenLabs.McpServerTransport
> = mcpServerTransport;

export declare namespace McpServerTransport {
  export type Raw = 'SSE' | 'STREAMABLE_HTTP';
}
