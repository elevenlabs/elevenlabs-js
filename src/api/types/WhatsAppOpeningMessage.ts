import * as core from '../../core';

/**
 * The template a business-initiated conversation opened with, and how far it got.
 */
export interface WhatsAppOpeningMessage {
  templateName: string;
  wamid?: string;
  sentAtUnix: number;
  deliveredAtUnix?: number;
  readAtUnix?: number;
  repliedAtUnix?: number;
  failedAtUnix?: number;
  errorCode?: string;
  pricingCategory?: string;
  billable?: boolean;
}
/**
 * zurg schema for the WhatsAppOpeningMessage model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const whatsAppOpeningMessage: core.serialization.Schema<any, WhatsAppOpeningMessage> =
  core.serialization.object({
    templateName: core.serialization.property('template_name', core.serialization.string()),
    wamid: core.serialization.string().optional(),
    sentAtUnix: core.serialization.property('sent_at_unix', core.serialization.number()),
    deliveredAtUnix: core.serialization.property(
      'delivered_at_unix',
      core.serialization.number().optional(),
    ),
    readAtUnix: core.serialization.property('read_at_unix', core.serialization.number().optional()),
    repliedAtUnix: core.serialization.property(
      'replied_at_unix',
      core.serialization.number().optional(),
    ),
    failedAtUnix: core.serialization.property(
      'failed_at_unix',
      core.serialization.number().optional(),
    ),
    errorCode: core.serialization.property('error_code', core.serialization.string().optional()),
    pricingCategory: core.serialization.property(
      'pricing_category',
      core.serialization.string().optional(),
    ),
    billable: core.serialization.boolean().optional(),
  });
export const whatsAppOpeningMessageResponse = whatsAppOpeningMessage;
export const whatsAppOpeningMessageRequest = whatsAppOpeningMessage;
