import * as core from '../../core';
import {
  AsyncConversationMetadataDeliveryStatus,
  asyncConversationMetadataDeliveryStatus,
} from './AsyncConversationMetadataDeliveryStatus';
import {
  AsyncConversationMetadataPlatformMetadata,
  asyncConversationMetadataPlatformMetadata,
} from './AsyncConversationMetadataPlatformMetadata';

/**
 * Metadata for async conversation delivery (Zendesk, Slack, etc.).
 */
export interface AsyncConversationMetadata {
  deliveryStatus: AsyncConversationMetadataDeliveryStatus;
  deliveryTimestamp: number;
  deliveryError?: string;
  externalSystem: string;
  externalId: string;
  externalLink?: string;
  retryCount?: number;
  lastRetryTimestamp?: number;
  lastProcessedExternalMessageId?: string;
  integrationTriggerId?: string;
  platformMetadata?: AsyncConversationMetadataPlatformMetadata;
}
/**
 * zurg schema for the AsyncConversationMetadata model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const asyncConversationMetadata: core.serialization.Schema<any, AsyncConversationMetadata> =
  core.serialization.object({
    deliveryStatus: core.serialization.property(
      'delivery_status',
      core.serialization.lazy(() => asyncConversationMetadataDeliveryStatus),
    ),
    deliveryTimestamp: core.serialization.property(
      'delivery_timestamp',
      core.serialization.number(),
    ),
    deliveryError: core.serialization.property(
      'delivery_error',
      core.serialization.string().optional(),
    ),
    externalSystem: core.serialization.property('external_system', core.serialization.string()),
    externalId: core.serialization.property('external_id', core.serialization.string()),
    externalLink: core.serialization.property(
      'external_link',
      core.serialization.string().optional(),
    ),
    retryCount: core.serialization.property('retry_count', core.serialization.number().optional()),
    lastRetryTimestamp: core.serialization.property(
      'last_retry_timestamp',
      core.serialization.number().optional(),
    ),
    lastProcessedExternalMessageId: core.serialization.property(
      'last_processed_external_message_id',
      core.serialization.string().optional(),
    ),
    integrationTriggerId: core.serialization.property(
      'integration_trigger_id',
      core.serialization.string().optional(),
    ),
    platformMetadata: core.serialization.property(
      'platform_metadata',
      core.serialization.lazy(() => asyncConversationMetadataPlatformMetadata).optional(),
    ),
  });
export const asyncConversationMetadataResponse = asyncConversationMetadata;
export const asyncConversationMetadataRequest = asyncConversationMetadata;
