import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  addLeadsRequestRequest,
  addLeadsRequestResponse,
} from '../../../../../../../../api/resources/agents/resources/outboundCampaigns/resources/leads/types/AddLeadsRequest';
import type { SubmitCampaignRecipient } from '../../../../../../../types/SubmitCampaignRecipient';

export const AddLeadsRequest: core.serialization.Schema<
  AddLeadsRequest.Raw,
  ElevenLabs.agents.outboundCampaigns.leads.AddLeadsRequest
> = addLeadsRequestResponse;

export declare namespace AddLeadsRequest {
  export interface Raw {
    recipients: SubmitCampaignRecipient.Raw[];
  }
}
