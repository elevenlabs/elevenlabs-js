import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  whatsAppVoiceConfigRequest,
  whatsAppVoiceConfigResponse,
} from '../../api/types/WhatsAppVoiceConfig';

export const WhatsAppVoiceConfig: core.serialization.Schema<
  WhatsAppVoiceConfig.Raw,
  ElevenLabs.WhatsAppVoiceConfig
> = whatsAppVoiceConfigResponse;

export declare namespace WhatsAppVoiceConfig {
  export interface Raw {
    whatsapp_call_permission_request_template_name: string;
    whatsapp_call_permission_request_template_language_code: string;
  }
}
