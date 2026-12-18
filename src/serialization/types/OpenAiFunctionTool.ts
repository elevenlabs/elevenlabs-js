import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  openAiFunctionToolRequest,
  openAiFunctionToolResponse,
} from '../../api/types/OpenAiFunctionTool';

export const OpenAiFunctionTool: core.serialization.Schema<
  OpenAiFunctionTool.Raw,
  ElevenLabs.OpenAiFunctionTool
> = openAiFunctionToolResponse;

export declare namespace OpenAiFunctionTool {
  export interface Raw {
    name: string;
    description?: string | null;
    parameters?: Record<string, unknown> | null;
    response_timeout_secs?: number | null;
  }
}
