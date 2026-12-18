import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  whatsAppChannelConfigModeConfigRequest,
  whatsAppChannelConfigModeConfigResponse,
} from '../../api/types/WhatsAppChannelConfigModeConfig';
import type { WhatsAppMessageConfig as _WhatsAppMessageConfig } from './WhatsAppMessageConfig';
import type { WhatsAppVoiceConfig as _WhatsAppVoiceConfig } from './WhatsAppVoiceConfig';

export const WhatsAppChannelConfigModeConfig: core.serialization.Schema<
  WhatsAppChannelConfigModeConfig.Raw,
  ElevenLabs.WhatsAppChannelConfigModeConfig
> = whatsAppChannelConfigModeConfigResponse;

export declare namespace WhatsAppChannelConfigModeConfig {
  export type Raw = WhatsAppChannelConfigModeConfig.Voice | WhatsAppChannelConfigModeConfig.Message;

  export interface Voice extends _WhatsAppVoiceConfig.Raw {
    mode: 'voice';
  }
  export interface Message extends _WhatsAppMessageConfig.Raw {
    mode: 'message';
  }
}
