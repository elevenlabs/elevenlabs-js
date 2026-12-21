import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  toolRequestModelToolConfigRequest,
  toolRequestModelToolConfigResponse,
} from '../../api/types/ToolRequestModelToolConfig';
import type { ClientToolConfigInput as _ClientToolConfigInput } from './ClientToolConfigInput';
import type { SystemToolConfigInput as _SystemToolConfigInput } from './SystemToolConfigInput';
import type { WebhookToolConfigInput as _WebhookToolConfigInput } from './WebhookToolConfigInput';

export const ToolRequestModelToolConfig: core.serialization.Schema<
  ToolRequestModelToolConfig.Raw,
  ElevenLabs.ToolRequestModelToolConfig
> = toolRequestModelToolConfigResponse;

export declare namespace ToolRequestModelToolConfig {
  export type Raw =
    | ToolRequestModelToolConfig.Webhook
    | ToolRequestModelToolConfig.Client
    | ToolRequestModelToolConfig.System;

  export type Webhook = Omit<_WebhookToolConfigInput.Raw, 'type'> & {
    type: 'webhook';
  };
  export type Client = Omit<_ClientToolConfigInput.Raw, 'type'> & {
    type: 'client';
  };
  export interface System extends _SystemToolConfigInput.Raw {
    type: 'system';
  }
}
