import * as core from '../../core';
import {
  WhatsAppVoiceConfig as _WhatsAppVoiceConfig,
  whatsAppVoiceConfig,
} from './WhatsAppVoiceConfig';
import {
  SubmitWhatsAppMessageConfig as _SubmitWhatsAppMessageConfig,
  submitWhatsAppMessageConfig,
} from './SubmitWhatsAppMessageConfig';

export type SubmitWhatsAppChannelConfigModeConfig =
  | SubmitWhatsAppChannelConfigModeConfig.Voice
  | SubmitWhatsAppChannelConfigModeConfig.Message;

export namespace SubmitWhatsAppChannelConfigModeConfig {
  export interface Voice extends _WhatsAppVoiceConfig {
    mode: 'voice';
  }
  export interface Message extends _SubmitWhatsAppMessageConfig {
    mode: 'message';
  }
}

export const submitWhatsAppChannelConfigModeConfig: core.serialization.Schema<
  any,
  SubmitWhatsAppChannelConfigModeConfig
> = core.serialization.union(core.serialization.discriminant('mode', 'mode'), {
  voice: core.serialization.lazyObject(
    () => whatsAppVoiceConfig as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  message: core.serialization.lazyObject(
    () => submitWhatsAppMessageConfig as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const submitWhatsAppChannelConfigModeConfigResponse = submitWhatsAppChannelConfigModeConfig;
export const submitWhatsAppChannelConfigModeConfigRequest = submitWhatsAppChannelConfigModeConfig;
