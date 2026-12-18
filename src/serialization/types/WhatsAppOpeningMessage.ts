import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  whatsAppOpeningMessageRequest,
  whatsAppOpeningMessageResponse,
} from '../../api/types/WhatsAppOpeningMessage';

export const WhatsAppOpeningMessage: core.serialization.Schema<
  WhatsAppOpeningMessage.Raw,
  ElevenLabs.WhatsAppOpeningMessage
> = whatsAppOpeningMessageResponse;

export declare namespace WhatsAppOpeningMessage {
  export interface Raw {
    template_name: string;
    wamid?: string | null;
    sent_at_unix: number;
    delivered_at_unix?: number | null;
    read_at_unix?: number | null;
    replied_at_unix?: number | null;
    failed_at_unix?: number | null;
    error_code?: string | null;
    pricing_category?: string | null;
    billable?: boolean | null;
  }
}
