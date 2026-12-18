import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  mcpServerConfigOutputAuthConnectionRequest,
  mcpServerConfigOutputAuthConnectionResponse,
} from '../../api/types/McpServerConfigOutputAuthConnection';
import type { AuthConnectionLocator } from './AuthConnectionLocator';
import type { EnvironmentAuthConnectionLocator } from './EnvironmentAuthConnectionLocator';

export const McpServerConfigOutputAuthConnection: core.serialization.Schema<
  McpServerConfigOutputAuthConnection.Raw,
  ElevenLabs.McpServerConfigOutputAuthConnection
> = mcpServerConfigOutputAuthConnectionResponse;

export declare namespace McpServerConfigOutputAuthConnection {
  export type Raw = AuthConnectionLocator.Raw | EnvironmentAuthConnectionLocator.Raw;
}
