import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  mcpApprovedToolDefinitionRequest,
  mcpApprovedToolDefinitionResponse,
} from '../../api/types/McpApprovedToolDefinition';

export const McpApprovedToolDefinition: core.serialization.Schema<
  McpApprovedToolDefinition.Raw,
  ElevenLabs.McpApprovedToolDefinition
> = mcpApprovedToolDefinitionResponse;

export declare namespace McpApprovedToolDefinition {
  export interface Raw {
    description?: string | null;
    input_schema?: Record<string, unknown> | null;
  }
}
