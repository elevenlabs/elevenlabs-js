import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  whatsAppRecipientRequest,
  whatsAppRecipientResponse,
} from '../../api/types/WhatsAppRecipient';

export const WhatsAppRecipient: core.serialization.Schema<
  WhatsAppRecipient.Raw,
  ElevenLabs.WhatsAppRecipient
> = whatsAppRecipientResponse;

export declare namespace WhatsAppRecipient {
  export interface Raw {
    phone?: string | null;
    bsuid?: string | null;
  }
}
