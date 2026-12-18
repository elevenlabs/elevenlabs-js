import * as core from '../../../../../../core';
import {
  OutboundCallRecipient,
  outboundCallRecipient,
} from '../../../../../types/OutboundCallRecipient';
import {
  BatchCallWhatsAppParams,
  batchCallWhatsAppParams,
} from '../../../../../types/BatchCallWhatsAppParams';
import {
  TelephonyCallConfigInput,
  telephonyCallConfigInput,
} from '../../../../../types/TelephonyCallConfigInput';

export interface BodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPost {
  callName: string;
  agentId: string;
  recipients: OutboundCallRecipient[];
  scheduledTimeUnix?: number;
  agentPhoneNumberId?: string;
  whatsappParams?: BatchCallWhatsAppParams;
  timezone?: string;
  branchId?: string;
  environment?: string;
  telephonyCallConfig?: TelephonyCallConfigInput;
  /** Maximum number of simultaneous calls for this batch. When set, dispatch is governed by this limit rather than workspace/agent capacity percentages. */
  targetConcurrencyLimit?: number;
}
/**
 * zurg schema for the BodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPost: core.serialization.Schema<
  any,
  BodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPost
> = core.serialization.object({
  callName: core.serialization.property('call_name', core.serialization.string()),
  agentId: core.serialization.property('agent_id', core.serialization.string()),
  recipients: core.serialization.list(core.serialization.lazy(() => outboundCallRecipient)),
  scheduledTimeUnix: core.serialization.property(
    'scheduled_time_unix',
    core.serialization.number().optional(),
  ),
  agentPhoneNumberId: core.serialization.property(
    'agent_phone_number_id',
    core.serialization.string().optional(),
  ),
  whatsappParams: core.serialization.property(
    'whatsapp_params',
    core.serialization.lazy(() => batchCallWhatsAppParams).optional(),
  ),
  timezone: core.serialization.string().optional(),
  branchId: core.serialization.property('branch_id', core.serialization.string().optional()),
  environment: core.serialization.string().optional(),
  telephonyCallConfig: core.serialization.property(
    'telephony_call_config',
    core.serialization.lazy(() => telephonyCallConfigInput).optional(),
  ),
  targetConcurrencyLimit: core.serialization.property(
    'target_concurrency_limit',
    core.serialization.number().optional(),
  ),
});
export const bodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPostResponse =
  bodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPost;
export const bodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPostRequest =
  bodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPost;
