import * as core from '../../core';
import {
  WebhookToolConfigInput as _WebhookToolConfigInput,
  webhookToolConfigInput,
} from './WebhookToolConfigInput';
import {
  ClientToolConfigInput as _ClientToolConfigInput,
  clientToolConfigInput,
} from './ClientToolConfigInput';
import {
  SystemToolConfigInput as _SystemToolConfigInput,
  systemToolConfigInput,
} from './SystemToolConfigInput';

/**
 * Configuration for the tool
 */
export type ToolRequestModelToolConfig =
  | ToolRequestModelToolConfig.Webhook
  | ToolRequestModelToolConfig.Client
  | ToolRequestModelToolConfig.System;

export namespace ToolRequestModelToolConfig {
  export interface Webhook extends _WebhookToolConfigInput {
    type: 'webhook';
  }
  export interface Client extends _ClientToolConfigInput {
    type: 'client';
  }
  export interface System extends _SystemToolConfigInput {
    type: 'system';
  }
}

export const toolRequestModelToolConfig: core.serialization.Schema<
  any,
  ToolRequestModelToolConfig
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  webhook: core.serialization.lazyObject(
    () => webhookToolConfigInput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  client: core.serialization.lazyObject(
    () => clientToolConfigInput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  system: core.serialization.lazyObject(
    () => systemToolConfigInput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const toolRequestModelToolConfigResponse = toolRequestModelToolConfig;
export const toolRequestModelToolConfigRequest = toolRequestModelToolConfig;
