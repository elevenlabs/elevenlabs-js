import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  asyncConversationMetadataRequest,
  asyncConversationMetadataResponse,
} from '../../api/types/AsyncConversationMetadata';
import type { AsyncConversationMetadataDeliveryStatus } from './AsyncConversationMetadataDeliveryStatus';
import type { AsyncConversationMetadataPlatformMetadata } from './AsyncConversationMetadataPlatformMetadata';

export const AsyncConversationMetadata: core.serialization.Schema<
  AsyncConversationMetadata.Raw,
  ElevenLabs.AsyncConversationMetadata
> = asyncConversationMetadataResponse;

export declare namespace AsyncConversationMetadata {
  export interface Raw {
    delivery_status: AsyncConversationMetadataDeliveryStatus.Raw;
    delivery_timestamp: number;
    delivery_error?: string | null;
    external_system: string;
    external_id: string;
    external_link?: string | null;
    retry_count?: number | null;
    last_retry_timestamp?: number | null;
    last_processed_external_message_id?: string | null;
    integration_trigger_id?: string | null;
    platform_metadata?: AsyncConversationMetadataPlatformMetadata.Raw | null;
  }
}
