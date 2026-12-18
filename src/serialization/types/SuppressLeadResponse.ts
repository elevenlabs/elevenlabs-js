import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  suppressLeadResponseRequest,
  suppressLeadResponseResponse,
} from '../../api/types/SuppressLeadResponse';

export const SuppressLeadResponse: core.serialization.Schema<
  SuppressLeadResponse.Raw,
  ElevenLabs.SuppressLeadResponse
> = suppressLeadResponseResponse;

export declare namespace SuppressLeadResponse {
  export interface Raw {
    campaign_id: string;
    lead_id: string;
    has_calls_in_flight: boolean;
  }
}
