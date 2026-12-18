import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  mcpServerConfigUpdateRequestModelAuthConnectionRequest,
  mcpServerConfigUpdateRequestModelAuthConnectionResponse,
} from '../../../../../../api/resources/agents/resources/mcpServers/types/McpServerConfigUpdateRequestModelAuthConnection';
import type { AuthConnectionLocator } from '../../../../../types/AuthConnectionLocator';
import type { EnvironmentAuthConnectionLocator } from '../../../../../types/EnvironmentAuthConnectionLocator';

export const McpServerConfigUpdateRequestModelAuthConnection: core.serialization.Schema<
  McpServerConfigUpdateRequestModelAuthConnection.Raw,
  ElevenLabs.agents.mcpServers.McpServerConfigUpdateRequestModelAuthConnection
> = mcpServerConfigUpdateRequestModelAuthConnectionResponse;

export declare namespace McpServerConfigUpdateRequestModelAuthConnection {
  export type Raw = AuthConnectionLocator.Raw | EnvironmentAuthConnectionLocator.Raw;
}
