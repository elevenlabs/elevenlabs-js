import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  batchCallDetailedResponseRequest,
  batchCallDetailedResponseResponse,
} from '../../api/types/BatchCallDetailedResponse';
import type { BatchCallStatus } from './BatchCallStatus';
import type { BatchCallWhatsAppParams } from './BatchCallWhatsAppParams';
import type { OutboundCallRecipientResponseModel } from './OutboundCallRecipientResponseModel';
import type { TelephonyCallConfigOutput } from './TelephonyCallConfigOutput';
import type { TelephonyProvider } from './TelephonyProvider';

export const BatchCallDetailedResponse: core.serialization.Schema<
  BatchCallDetailedResponse.Raw,
  ElevenLabs.BatchCallDetailedResponse
> = batchCallDetailedResponseResponse;

export declare namespace BatchCallDetailedResponse {
  export interface Raw {
    id: string;
    phone_number_id: string | null;
    phone_provider: TelephonyProvider.Raw | null;
    whatsapp_params: BatchCallWhatsAppParams.Raw | null;
    name: string;
    agent_id: string;
    branch_id: string | null;
    environment: string | null;
    created_at_unix: number;
    scheduled_time_unix: number;
    timezone: string | null;
    total_calls_dispatched: number;
    total_calls_scheduled: number;
    total_calls_finished: number;
    last_updated_at_unix: number;
    status: BatchCallStatus.Raw;
    retry_count: number;
    telephony_call_config: TelephonyCallConfigOutput.Raw;
    target_concurrency_limit: number | null;
    agent_name: string;
    branch_name: string | null;
    recipients: OutboundCallRecipientResponseModel.Raw[];
  }
}
