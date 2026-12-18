import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  submitWhatsAppChannelConfigModeConfigRequest,
  submitWhatsAppChannelConfigModeConfigResponse,
} from '../../api/types/SubmitWhatsAppChannelConfigModeConfig';
import type { SubmitWhatsAppMessageConfig as _SubmitWhatsAppMessageConfig } from './SubmitWhatsAppMessageConfig';
import type { WhatsAppVoiceConfig as _WhatsAppVoiceConfig } from './WhatsAppVoiceConfig';

export const SubmitWhatsAppChannelConfigModeConfig: core.serialization.Schema<
  SubmitWhatsAppChannelConfigModeConfig.Raw,
  ElevenLabs.SubmitWhatsAppChannelConfigModeConfig
> = submitWhatsAppChannelConfigModeConfigResponse;

export declare namespace SubmitWhatsAppChannelConfigModeConfig {
  export type Raw =
    | SubmitWhatsAppChannelConfigModeConfig.Voice
    | SubmitWhatsAppChannelConfigModeConfig.Message;

  export interface Voice extends _WhatsAppVoiceConfig.Raw {
    mode: 'voice';
  }
  export interface Message extends _SubmitWhatsAppMessageConfig.Raw {
    mode: 'message';
  }
}
