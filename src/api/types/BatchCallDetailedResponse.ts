import * as core from '../../core';
import { TelephonyProvider, telephonyProvider } from './TelephonyProvider';
import { BatchCallWhatsAppParams, batchCallWhatsAppParams } from './BatchCallWhatsAppParams';
import { BatchCallStatus, batchCallStatus } from './BatchCallStatus';
import { TelephonyCallConfigOutput, telephonyCallConfigOutput } from './TelephonyCallConfigOutput';
import {
  OutboundCallRecipientResponseModel,
  outboundCallRecipientResponseModel,
} from './OutboundCallRecipientResponseModel';

/**
 * Detailed response model for a batch call including all recipients.
 */
export interface BatchCallDetailedResponse {
  id: string;
  phoneNumberId?: string;
  phoneProvider?: TelephonyProvider;
  whatsappParams?: BatchCallWhatsAppParams;
  name: string;
  agentId: string;
  branchId?: string;
  environment?: string;
  createdAtUnix: number;
  scheduledTimeUnix: number;
  timezone?: string;
  totalCallsDispatched: number;
  totalCallsScheduled: number;
  totalCallsFinished: number;
  lastUpdatedAtUnix: number;
  status: BatchCallStatus;
  retryCount: number;
  telephonyCallConfig: TelephonyCallConfigOutput;
  /** Maximum number of simultaneous calls for this batch. When set, dispatch is governed by this limit rather than workspace/agent capacity percentages. */
  targetConcurrencyLimit?: number;
  agentName: string;
  branchName?: string;
  recipients: OutboundCallRecipientResponseModel[];
}
/**
 * zurg schema for the BatchCallDetailedResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const batchCallDetailedResponse: core.serialization.Schema<any, BatchCallDetailedResponse> =
  core.serialization.object({
    id: core.serialization.string(),
    phoneNumberId: core.serialization.property(
      'phone_number_id',
      core.serialization.string().optional(),
    ),
    phoneProvider: core.serialization.property(
      'phone_provider',
      core.serialization.lazy(() => telephonyProvider).optional(),
    ),
    whatsappParams: core.serialization.property(
      'whatsapp_params',
      core.serialization.lazy(() => batchCallWhatsAppParams).optional(),
    ),
    name: core.serialization.string(),
    agentId: core.serialization.property('agent_id', core.serialization.string()),
    branchId: core.serialization.property('branch_id', core.serialization.string().optional()),
    environment: core.serialization.string().optional(),
    createdAtUnix: core.serialization.property('created_at_unix', core.serialization.number()),
    scheduledTimeUnix: core.serialization.property(
      'scheduled_time_unix',
      core.serialization.number(),
    ),
    timezone: core.serialization.string().optional(),
    totalCallsDispatched: core.serialization.property(
      'total_calls_dispatched',
      core.serialization.number(),
    ),
    totalCallsScheduled: core.serialization.property(
      'total_calls_scheduled',
      core.serialization.number(),
    ),
    totalCallsFinished: core.serialization.property(
      'total_calls_finished',
      core.serialization.number(),
    ),
    lastUpdatedAtUnix: core.serialization.property(
      'last_updated_at_unix',
      core.serialization.number(),
    ),
    status: core.serialization.lazy(() => batchCallStatus),
    retryCount: core.serialization.property('retry_count', core.serialization.number()),
    telephonyCallConfig: core.serialization.property(
      'telephony_call_config',
      core.serialization.lazy(() => telephonyCallConfigOutput),
    ),
    targetConcurrencyLimit: core.serialization.property(
      'target_concurrency_limit',
      core.serialization.number().optional(),
    ),
    agentName: core.serialization.property('agent_name', core.serialization.string()),
    branchName: core.serialization.property('branch_name', core.serialization.string().optional()),
    recipients: core.serialization.list(
      core.serialization.lazy(() => outboundCallRecipientResponseModel),
    ),
  });
export const batchCallDetailedResponseResponse = batchCallDetailedResponse;
export const batchCallDetailedResponseRequest = batchCallDetailedResponse;
