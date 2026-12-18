import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  whatsAppOutboundMessageResponseRequest,
  whatsAppOutboundMessageResponseResponse,
} from '../../api/types/WhatsAppOutboundMessageResponse';

export const WhatsAppOutboundMessageResponse: core.serialization.Schema<
  WhatsAppOutboundMessageResponse.Raw,
  ElevenLabs.WhatsAppOutboundMessageResponse
> = whatsAppOutboundMessageResponseResponse;

export declare namespace WhatsAppOutboundMessageResponse {
  export interface Raw {
    conversation_id: string;
  }
}
