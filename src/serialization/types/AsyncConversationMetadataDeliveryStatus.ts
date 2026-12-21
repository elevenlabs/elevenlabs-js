import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { asyncConversationMetadataDeliveryStatus } from '../../api/types/AsyncConversationMetadataDeliveryStatus';

export const AsyncConversationMetadataDeliveryStatus: core.serialization.Schema<
  AsyncConversationMetadataDeliveryStatus.Raw,
  ElevenLabs.AsyncConversationMetadataDeliveryStatus
> = asyncConversationMetadataDeliveryStatus;

export declare namespace AsyncConversationMetadataDeliveryStatus {
  export type Raw = 'pending' | 'success' | 'failed';
}
