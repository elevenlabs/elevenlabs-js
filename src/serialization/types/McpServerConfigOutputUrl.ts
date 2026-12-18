import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  mcpServerConfigOutputUrlRequest,
  mcpServerConfigOutputUrlResponse,
} from '../../api/types/McpServerConfigOutputUrl';
import type { ConvAiSecretLocator } from './ConvAiSecretLocator';

export const McpServerConfigOutputUrl: core.serialization.Schema<
  McpServerConfigOutputUrl.Raw,
  ElevenLabs.McpServerConfigOutputUrl
> = mcpServerConfigOutputUrlResponse;

export declare namespace McpServerConfigOutputUrl {
  export type Raw = string | ConvAiSecretLocator.Raw;
}
