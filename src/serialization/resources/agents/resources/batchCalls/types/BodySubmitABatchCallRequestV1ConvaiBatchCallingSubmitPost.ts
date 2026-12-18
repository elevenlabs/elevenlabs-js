import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  bodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPostRequest,
  bodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPostResponse,
} from '../../../../../../api/resources/agents/resources/batchCalls/types/BodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPost';
import type { BatchCallWhatsAppParams } from '../../../../../types/BatchCallWhatsAppParams';
import type { OutboundCallRecipient } from '../../../../../types/OutboundCallRecipient';
import type { TelephonyCallConfigInput } from '../../../../../types/TelephonyCallConfigInput';

export const BodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPost: core.serialization.Schema<
  BodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPost.Raw,
  ElevenLabs.agents.batchCalls.BodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPost
> = bodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPostResponse;

export declare namespace BodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPost {
  export interface Raw {
    call_name: string;
    agent_id: string;
    recipients: OutboundCallRecipient.Raw[];
    scheduled_time_unix?: number | null;
    agent_phone_number_id?: string | null;
    whatsapp_params?: BatchCallWhatsAppParams.Raw | null;
    timezone?: string | null;
    branch_id?: string | null;
    environment?: string | null;
    telephony_call_config?: TelephonyCallConfigInput.Raw | null;
    target_concurrency_limit?: number | null;
  }
}
