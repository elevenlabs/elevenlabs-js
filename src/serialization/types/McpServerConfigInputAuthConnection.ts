import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  mcpServerConfigInputAuthConnectionRequest,
  mcpServerConfigInputAuthConnectionResponse,
} from '../../api/types/McpServerConfigInputAuthConnection';
import type { AuthConnectionLocator } from './AuthConnectionLocator';
import type { EnvironmentAuthConnectionLocator } from './EnvironmentAuthConnectionLocator';

export const McpServerConfigInputAuthConnection: core.serialization.Schema<
  McpServerConfigInputAuthConnection.Raw,
  ElevenLabs.McpServerConfigInputAuthConnection
> = mcpServerConfigInputAuthConnectionResponse;

export declare namespace McpServerConfigInputAuthConnection {
  export type Raw = AuthConnectionLocator.Raw | EnvironmentAuthConnectionLocator.Raw;
}
