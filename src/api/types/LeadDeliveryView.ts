import * as core from '../../core';
import { BatchCallRecipientStatus, batchCallRecipientStatus } from './BatchCallRecipientStatus';
import { LeadDeliveryViewStage, leadDeliveryViewStage } from './LeadDeliveryViewStage';

export interface LeadDeliveryView {
  status: BatchCallRecipientStatus;
  /** The furthest the message got, or `failed` if sending it failed. */
  stage: LeadDeliveryViewStage;
  sentAtUnix?: number;
  deliveredAtUnix?: number;
  readAtUnix?: number;
  repliedAtUnix?: number;
  failedAtUnix?: number;
  /** Why the message failed to reach the contact. */
  errorMessage?: string;
}
/**
 * zurg schema for the LeadDeliveryView model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const leadDeliveryView: core.serialization.Schema<any, LeadDeliveryView> =
  core.serialization.object({
    status: core.serialization.lazy(() => batchCallRecipientStatus),
    stage: core.serialization.lazy(() => leadDeliveryViewStage),
    sentAtUnix: core.serialization.property('sent_at_unix', core.serialization.number().optional()),
    deliveredAtUnix: core.serialization.property(
      'delivered_at_unix',
      core.serialization.number().optional(),
    ),
    readAtUnix: core.serialization.property('read_at_unix', core.serialization.number().optional()),
    repliedAtUnix: core.serialization.property(
      'replied_at_unix',
      core.serialization.number().optional(),
    ),
    failedAtUnix: core.serialization.property(
      'failed_at_unix',
      core.serialization.number().optional(),
    ),
    errorMessage: core.serialization.property(
      'error_message',
      core.serialization.string().optional(),
    ),
  });
export const leadDeliveryViewResponse = leadDeliveryView;
export const leadDeliveryViewRequest = leadDeliveryView;
