import * as core from '../../core';
import { AttentionStatus, attentionStatus } from './AttentionStatus';

export interface AttentionView {
  attentionId: string;
  campaignId: string;
  /** The cause, such as `agent_unavailable` or `phone_number_unavailable`. */
  reason: string;
  /** What went wrong and how to fix it. */
  detail: string;
  status: AttentionStatus;
  /** Whether a retry places the calls the item holds back. Items that can't be retried are closed by resolving them. */
  retryable: boolean;
  /** The note recorded on resolving the item. */
  resolution?: string;
  createdAtUnix: number;
  updatedAtUnix: number;
}
/**
 * zurg schema for the AttentionView model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const attentionView: core.serialization.Schema<any, AttentionView> =
  core.serialization.object({
    attentionId: core.serialization.property('attention_id', core.serialization.string()),
    campaignId: core.serialization.property('campaign_id', core.serialization.string()),
    reason: core.serialization.string(),
    detail: core.serialization.string(),
    status: core.serialization.lazy(() => attentionStatus),
    retryable: core.serialization.boolean(),
    resolution: core.serialization.string().optional(),
    createdAtUnix: core.serialization.property('created_at_unix', core.serialization.number()),
    updatedAtUnix: core.serialization.property('updated_at_unix', core.serialization.number()),
  });
export const attentionViewResponse = attentionView;
export const attentionViewRequest = attentionView;
