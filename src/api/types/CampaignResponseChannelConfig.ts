import * as core from '../../core';
import {
  PhoneChannelConfigOutput as _PhoneChannelConfigOutput,
  phoneChannelConfigOutput,
} from './PhoneChannelConfigOutput';
import {
  WhatsAppChannelConfig as _WhatsAppChannelConfig,
  whatsAppChannelConfig,
} from './WhatsAppChannelConfig';

export type CampaignResponseChannelConfig =
  | CampaignResponseChannelConfig.Phone
  | CampaignResponseChannelConfig.Whatsapp;

export namespace CampaignResponseChannelConfig {
  export interface Phone extends _PhoneChannelConfigOutput {
    channel: 'phone';
  }
  export interface Whatsapp extends _WhatsAppChannelConfig {
    channel: 'whatsapp';
  }
}

export const campaignResponseChannelConfig: core.serialization.Schema<
  any,
  CampaignResponseChannelConfig
> = core.serialization.union(core.serialization.discriminant('channel', 'channel'), {
  phone: core.serialization.lazyObject(
    () => phoneChannelConfigOutput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  whatsapp: core.serialization.lazyObject(
    () => whatsAppChannelConfig as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const campaignResponseChannelConfigResponse = campaignResponseChannelConfig;
export const campaignResponseChannelConfigRequest = campaignResponseChannelConfig;
