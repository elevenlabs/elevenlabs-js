import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  toolExecutionResponseModelToolCallDetailsRequest,
  toolExecutionResponseModelToolCallDetailsResponse,
} from '../../api/types/ToolExecutionResponseModelToolCallDetails';
import type { ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutput as _ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutput } from './ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutput';
import type { ConversationHistoryTranscriptToolCallClientDetails as _ConversationHistoryTranscriptToolCallClientDetails } from './ConversationHistoryTranscriptToolCallClientDetails';
import type { ConversationHistoryTranscriptToolCallMcpDetails as _ConversationHistoryTranscriptToolCallMcpDetails } from './ConversationHistoryTranscriptToolCallMcpDetails';
import type { ConversationHistoryTranscriptToolCallWebhookDetails as _ConversationHistoryTranscriptToolCallWebhookDetails } from './ConversationHistoryTranscriptToolCallWebhookDetails';

export const ToolExecutionResponseModelToolCallDetails: core.serialization.Schema<
  ToolExecutionResponseModelToolCallDetails.Raw,
  ElevenLabs.ToolExecutionResponseModelToolCallDetails
> = toolExecutionResponseModelToolCallDetailsResponse;

export declare namespace ToolExecutionResponseModelToolCallDetails {
  export type Raw =
    | ToolExecutionResponseModelToolCallDetails.Webhook
    | ToolExecutionResponseModelToolCallDetails.Client
    | ToolExecutionResponseModelToolCallDetails.Mcp
    | ToolExecutionResponseModelToolCallDetails.ApiIntegrationWebhook;

  export interface Webhook extends _ConversationHistoryTranscriptToolCallWebhookDetails.Raw {
    type: 'webhook';
  }
  export type Client = Omit<_ConversationHistoryTranscriptToolCallClientDetails.Raw, 'type'> & {
    type: 'client';
  };
  export type Mcp = Omit<_ConversationHistoryTranscriptToolCallMcpDetails.Raw, 'type'> & {
    type: 'mcp';
  };
  export interface ApiIntegrationWebhook
    extends _ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutput.Raw {
    type: 'api_integration_webhook';
  }
}
