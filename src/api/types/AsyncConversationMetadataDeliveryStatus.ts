import * as core from '../../core';

export const AsyncConversationMetadataDeliveryStatus = {
  Pending: 'pending',
  Success: 'success',
  Failed: 'failed',
} as const;

export type AsyncConversationMetadataDeliveryStatus =
  (typeof AsyncConversationMetadataDeliveryStatus)[keyof typeof AsyncConversationMetadataDeliveryStatus];

export const asyncConversationMetadataDeliveryStatus: core.serialization.Schema<
  any,
  AsyncConversationMetadataDeliveryStatus
> = core.serialization.enum_(['pending', 'success', 'failed']);
