import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  toolResponseModelToolConfigRequest,
  toolResponseModelToolConfigResponse,
} from '../../api/types/ToolResponseModelToolConfig';
import type { ClientToolConfigOutput as _ClientToolConfigOutput } from './ClientToolConfigOutput';
import type { McpToolConfigOutput as _McpToolConfigOutput } from './McpToolConfigOutput';
import type { SystemToolConfigOutput as _SystemToolConfigOutput } from './SystemToolConfigOutput';
import type { WebhookToolConfigOutput as _WebhookToolConfigOutput } from './WebhookToolConfigOutput';

export const ToolResponseModelToolConfig: core.serialization.Schema<
  ToolResponseModelToolConfig.Raw,
  ElevenLabs.ToolResponseModelToolConfig
> = toolResponseModelToolConfigResponse;

export declare namespace ToolResponseModelToolConfig {
  export type Raw =
    | ToolResponseModelToolConfig.Webhook
    | ToolResponseModelToolConfig.Client
    | ToolResponseModelToolConfig.System
    | ToolResponseModelToolConfig.Mcp;

  export type Webhook = Omit<_WebhookToolConfigOutput.Raw, 'type'> & {
    type: 'webhook';
  };
  export type Client = Omit<_ClientToolConfigOutput.Raw, 'type'> & {
    type: 'client';
  };
  export interface System extends _SystemToolConfigOutput.Raw {
    type: 'system';
  }
  export type Mcp = Omit<_McpToolConfigOutput.Raw, 'type'> & {
    type: 'mcp';
  };
}
