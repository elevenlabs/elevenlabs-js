import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  submitWhatsAppChannelConfigRequest,
  submitWhatsAppChannelConfigResponse,
} from '../../api/types/SubmitWhatsAppChannelConfig';
import type { SubmitWhatsAppChannelConfigModeConfig } from './SubmitWhatsAppChannelConfigModeConfig';

export const SubmitWhatsAppChannelConfig: core.serialization.Schema<
  SubmitWhatsAppChannelConfig.Raw,
  ElevenLabs.SubmitWhatsAppChannelConfig
> = submitWhatsAppChannelConfigResponse;

export declare namespace SubmitWhatsAppChannelConfig {
  export interface Raw {
    whatsapp_phone_number_id: string;
    mode_config: SubmitWhatsAppChannelConfigModeConfig.Raw;
  }
}
