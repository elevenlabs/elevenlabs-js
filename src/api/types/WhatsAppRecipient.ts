import * as core from '../../core';

/**
 * A WhatsApp user by phone number and/or BSUID; the phone wins where one is needed.
 */
export interface WhatsAppRecipient {
  phone?: string;
  bsuid?: string;
}
/**
 * zurg schema for the WhatsAppRecipient model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const whatsAppRecipient: core.serialization.Schema<any, WhatsAppRecipient> =
  core.serialization.object({
    phone: core.serialization.string().optional(),
    bsuid: core.serialization.string().optional(),
  });
export const whatsAppRecipientResponse = whatsAppRecipient;
export const whatsAppRecipientRequest = whatsAppRecipient;
