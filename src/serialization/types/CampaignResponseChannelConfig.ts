import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  campaignResponseChannelConfigRequest,
  campaignResponseChannelConfigResponse,
} from '../../api/types/CampaignResponseChannelConfig';
import type { PhoneChannelConfigOutput as _PhoneChannelConfigOutput } from './PhoneChannelConfigOutput';
import type { WhatsAppChannelConfig as _WhatsAppChannelConfig } from './WhatsAppChannelConfig';

export const CampaignResponseChannelConfig: core.serialization.Schema<
  CampaignResponseChannelConfig.Raw,
  ElevenLabs.CampaignResponseChannelConfig
> = campaignResponseChannelConfigResponse;

export declare namespace CampaignResponseChannelConfig {
  export type Raw = CampaignResponseChannelConfig.Phone | CampaignResponseChannelConfig.Whatsapp;

  export interface Phone extends _PhoneChannelConfigOutput.Raw {
    channel: 'phone';
  }
  export interface Whatsapp extends _WhatsAppChannelConfig.Raw {
    channel: 'whatsapp';
  }
}
