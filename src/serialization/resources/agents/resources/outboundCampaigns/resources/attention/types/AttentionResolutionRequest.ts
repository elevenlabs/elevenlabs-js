import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  attentionResolutionRequestRequest,
  attentionResolutionRequestResponse,
} from '../../../../../../../../api/resources/agents/resources/outboundCampaigns/resources/attention/types/AttentionResolutionRequest';

export const AttentionResolutionRequest: core.serialization.Schema<
  AttentionResolutionRequest.Raw,
  ElevenLabs.agents.outboundCampaigns.attention.AttentionResolutionRequest
> = attentionResolutionRequestResponse;

export declare namespace AttentionResolutionRequest {
  export interface Raw {
    resolution: string;
  }
}
