import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  submitCampaignRequestChannelConfigRequest,
  submitCampaignRequestChannelConfigResponse,
} from '../../../../../../api/resources/agents/resources/outboundCampaigns/types/SubmitCampaignRequestChannelConfig';
import type { PhoneChannelConfigInput as _PhoneChannelConfigInput } from '../../../../../types/PhoneChannelConfigInput';
import type { SubmitWhatsAppChannelConfig as _SubmitWhatsAppChannelConfig } from '../../../../../types/SubmitWhatsAppChannelConfig';

export const SubmitCampaignRequestChannelConfig: core.serialization.Schema<
  SubmitCampaignRequestChannelConfig.Raw,
  ElevenLabs.agents.outboundCampaigns.SubmitCampaignRequestChannelConfig
> = submitCampaignRequestChannelConfigResponse;

export declare namespace SubmitCampaignRequestChannelConfig {
  export type Raw =
    | SubmitCampaignRequestChannelConfig.Phone
    | SubmitCampaignRequestChannelConfig.Whatsapp;

  export interface Phone extends _PhoneChannelConfigInput.Raw {
    channel: 'phone';
  }
  export interface Whatsapp extends _SubmitWhatsAppChannelConfig.Raw {
    channel: 'whatsapp';
  }
}
