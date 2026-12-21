import * as core from '../../core';
import {
  WebhookToolConfigOutput as _WebhookToolConfigOutput,
  webhookToolConfigOutput,
} from './WebhookToolConfigOutput';
import {
  ClientToolConfigOutput as _ClientToolConfigOutput,
  clientToolConfigOutput,
} from './ClientToolConfigOutput';
import {
  SystemToolConfigOutput as _SystemToolConfigOutput,
  systemToolConfigOutput,
} from './SystemToolConfigOutput';
import {
  McpToolConfigOutput as _McpToolConfigOutput,
  mcpToolConfigOutput,
} from './McpToolConfigOutput';

/**
 * The type of tool
 */
export type ToolResponseModelToolConfig =
  | ToolResponseModelToolConfig.Webhook
  | ToolResponseModelToolConfig.Client
  | ToolResponseModelToolConfig.System
  | ToolResponseModelToolConfig.Mcp;

export namespace ToolResponseModelToolConfig {
  export interface Webhook extends _WebhookToolConfigOutput {
    type: 'webhook';
  }
  export interface Client extends _ClientToolConfigOutput {
    type: 'client';
  }
  export interface System extends _SystemToolConfigOutput {
    type: 'system';
  }
  export interface Mcp extends _McpToolConfigOutput {
    type: 'mcp';
  }
}

export const toolResponseModelToolConfig: core.serialization.Schema<
  any,
  ToolResponseModelToolConfig
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  webhook: core.serialization.lazyObject(
    () => webhookToolConfigOutput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  client: core.serialization.lazyObject(
    () => clientToolConfigOutput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  system: core.serialization.lazyObject(
    () => systemToolConfigOutput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  mcp: core.serialization.lazyObject(
    () => mcpToolConfigOutput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const toolResponseModelToolConfigResponse = toolResponseModelToolConfig;
export const toolResponseModelToolConfigRequest = toolResponseModelToolConfig;
