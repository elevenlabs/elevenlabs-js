import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  mcpServerConfigInputUrlRequest,
  mcpServerConfigInputUrlResponse,
} from '../../api/types/McpServerConfigInputUrl';
import type { ConvAiSecretLocator } from './ConvAiSecretLocator';

export const McpServerConfigInputUrl: core.serialization.Schema<
  McpServerConfigInputUrl.Raw,
  ElevenLabs.McpServerConfigInputUrl
> = mcpServerConfigInputUrlResponse;

export declare namespace McpServerConfigInputUrl {
  export type Raw = string | ConvAiSecretLocator.Raw;
}
