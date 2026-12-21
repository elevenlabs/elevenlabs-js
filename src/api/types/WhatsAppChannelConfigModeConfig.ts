import * as core from '../../core';
import {
  WhatsAppVoiceConfig as _WhatsAppVoiceConfig,
  whatsAppVoiceConfig,
} from './WhatsAppVoiceConfig';
import {
  WhatsAppMessageConfig as _WhatsAppMessageConfig,
  whatsAppMessageConfig,
} from './WhatsAppMessageConfig';

export type WhatsAppChannelConfigModeConfig =
  | WhatsAppChannelConfigModeConfig.Voice
  | WhatsAppChannelConfigModeConfig.Message;

export namespace WhatsAppChannelConfigModeConfig {
  export interface Voice extends _WhatsAppVoiceConfig {
    mode: 'voice';
  }
  export interface Message extends _WhatsAppMessageConfig {
    mode: 'message';
  }
}

export const whatsAppChannelConfigModeConfig: core.serialization.Schema<
  any,
  WhatsAppChannelConfigModeConfig
> = core.serialization.union(core.serialization.discriminant('mode', 'mode'), {
  voice: core.serialization.lazyObject(
    () => whatsAppVoiceConfig as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  message: core.serialization.lazyObject(
    () => whatsAppMessageConfig as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const whatsAppChannelConfigModeConfigResponse = whatsAppChannelConfigModeConfig;
export const whatsAppChannelConfigModeConfigRequest = whatsAppChannelConfigModeConfig;
