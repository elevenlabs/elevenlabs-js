import * as core from '../../core';

export const LeadDeliveryViewStage = {
  Queued: 'queued',
  Sent: 'sent',
  Delivered: 'delivered',
  Read: 'read',
  Replied: 'replied',
  Failed: 'failed',
} as const;

export type LeadDeliveryViewStage =
  (typeof LeadDeliveryViewStage)[keyof typeof LeadDeliveryViewStage];

export const leadDeliveryViewStage: core.serialization.Schema<any, LeadDeliveryViewStage> =
  core.serialization.enum_(['queued', 'sent', 'delivered', 'read', 'replied', 'failed']);
