import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  mcpServerConfigInputSecretTokenRequest,
  mcpServerConfigInputSecretTokenResponse,
} from '../../api/types/McpServerConfigInputSecretToken';
import type { ConvAiSecretLocator } from './ConvAiSecretLocator';
import type { ConvAiUserSecretDbModel } from './ConvAiUserSecretDbModel';

export const McpServerConfigInputSecretToken: core.serialization.Schema<
  McpServerConfigInputSecretToken.Raw,
  ElevenLabs.McpServerConfigInputSecretToken
> = mcpServerConfigInputSecretTokenResponse;

export declare namespace McpServerConfigInputSecretToken {
  export type Raw = ConvAiSecretLocator.Raw | ConvAiUserSecretDbModel.Raw;
}
