import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  webhookSendResultResponseModelRequest,
  webhookSendResultResponseModelResponse,
} from '../../api/types/WebhookSendResultResponseModel';
import type { WebhookOutcome } from './WebhookOutcome';

export const WebhookSendResultResponseModel: core.serialization.Schema<
  WebhookSendResultResponseModel.Raw,
  ElevenLabs.WebhookSendResultResponseModel
> = webhookSendResultResponseModelResponse;

export declare namespace WebhookSendResultResponseModel {
  export interface Raw {
    delivery_id: string;
    outcome: WebhookOutcome.Raw;
    response_code: number | null;
    latency_ms: number | null;
    response_content_type: string | null;
    response_body_bytes: number | null;
    failure_origin: string | null;
  }
}
