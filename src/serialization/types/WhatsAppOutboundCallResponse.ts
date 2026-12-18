import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  whatsAppOutboundCallResponseRequest,
  whatsAppOutboundCallResponseResponse,
} from '../../api/types/WhatsAppOutboundCallResponse';

export const WhatsAppOutboundCallResponse: core.serialization.Schema<
  WhatsAppOutboundCallResponse.Raw,
  ElevenLabs.WhatsAppOutboundCallResponse
> = whatsAppOutboundCallResponseResponse;

export declare namespace WhatsAppOutboundCallResponse {
  export interface Raw {
    success: boolean;
    message: string;
    conversation_id: string | null;
  }
}
