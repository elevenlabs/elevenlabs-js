import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  whatsAppChannelConfigRequest,
  whatsAppChannelConfigResponse,
} from '../../api/types/WhatsAppChannelConfig';
import type { WhatsAppChannelConfigModeConfig } from './WhatsAppChannelConfigModeConfig';

export const WhatsAppChannelConfig: core.serialization.Schema<
  WhatsAppChannelConfig.Raw,
  ElevenLabs.WhatsAppChannelConfig
> = whatsAppChannelConfigResponse;

export declare namespace WhatsAppChannelConfig {
  export interface Raw {
    whatsapp_phone_number_id: string;
    mode_config: WhatsAppChannelConfigModeConfig.Raw;
  }
}
