import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { deliverableInfoRequest, deliverableInfoResponse } from '../../api/types/DeliverableInfo';

export const DeliverableInfo: core.serialization.Schema<
  DeliverableInfo.Raw,
  ElevenLabs.DeliverableInfo
> = deliverableInfoResponse;

export declare namespace DeliverableInfo {
  export interface Raw {
    signed_url: string;
    content_type: string;
    name: string;
    version?: number | null;
  }
}
