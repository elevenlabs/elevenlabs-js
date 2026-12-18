import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  mcpServerConfigOutputSecretTokenRequest,
  mcpServerConfigOutputSecretTokenResponse,
} from '../../api/types/McpServerConfigOutputSecretToken';
import type { ConvAiSecretLocator } from './ConvAiSecretLocator';
import type { ConvAiUserSecretDbModel } from './ConvAiUserSecretDbModel';

export const McpServerConfigOutputSecretToken: core.serialization.Schema<
  McpServerConfigOutputSecretToken.Raw,
  ElevenLabs.McpServerConfigOutputSecretToken
> = mcpServerConfigOutputSecretTokenResponse;

export declare namespace McpServerConfigOutputSecretToken {
  export type Raw = ConvAiSecretLocator.Raw | ConvAiUserSecretDbModel.Raw;
}
