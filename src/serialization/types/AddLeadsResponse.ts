import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  addLeadsResponseRequest,
  addLeadsResponseResponse,
} from '../../api/types/AddLeadsResponse';
import type { CampaignResponse } from './CampaignResponse';

export const AddLeadsResponse: core.serialization.Schema<
  AddLeadsResponse.Raw,
  ElevenLabs.AddLeadsResponse
> = addLeadsResponseResponse;

export declare namespace AddLeadsResponse {
  export interface Raw {
    campaign: CampaignResponse.Raw;
    added: number;
  }
}
