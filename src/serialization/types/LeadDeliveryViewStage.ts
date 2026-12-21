import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { leadDeliveryViewStage } from '../../api/types/LeadDeliveryViewStage';

export const LeadDeliveryViewStage: core.serialization.Schema<
  LeadDeliveryViewStage.Raw,
  ElevenLabs.LeadDeliveryViewStage
> = leadDeliveryViewStage;

export declare namespace LeadDeliveryViewStage {
  export type Raw = 'queued' | 'sent' | 'delivered' | 'read' | 'replied' | 'failed';
}
