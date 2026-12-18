import * as core from '../../../../../../core';
import {
  PhoneChannelConfigInput as _PhoneChannelConfigInput,
  phoneChannelConfigInput,
} from '../../../../../types/PhoneChannelConfigInput';
import {
  SubmitWhatsAppChannelConfig as _SubmitWhatsAppChannelConfig,
  submitWhatsAppChannelConfig,
} from '../../../../../types/SubmitWhatsAppChannelConfig';

export type SubmitCampaignRequestChannelConfig =
  | SubmitCampaignRequestChannelConfig.Phone
  | SubmitCampaignRequestChannelConfig.Whatsapp;

export namespace SubmitCampaignRequestChannelConfig {
  export interface Phone extends _PhoneChannelConfigInput {
    channel: 'phone';
  }
  export interface Whatsapp extends _SubmitWhatsAppChannelConfig {
    channel: 'whatsapp';
  }
}

export const submitCampaignRequestChannelConfig: core.serialization.Schema<
  any,
  SubmitCampaignRequestChannelConfig
> = core.serialization.union(core.serialization.discriminant('channel', 'channel'), {
  phone: core.serialization.lazyObject(
    () => phoneChannelConfigInput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  whatsapp: core.serialization.lazyObject(
    () => submitWhatsAppChannelConfig as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const submitCampaignRequestChannelConfigResponse = submitCampaignRequestChannelConfig;
export const submitCampaignRequestChannelConfigRequest = submitCampaignRequestChannelConfig;
