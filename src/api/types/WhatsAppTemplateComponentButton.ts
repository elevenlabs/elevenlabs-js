import * as core from '../../core';

export interface WhatsAppTemplateComponentButton {
  type: string;
  text?: string;
  url?: string;
}
/**
 * zurg schema for the WhatsAppTemplateComponentButton model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const whatsAppTemplateComponentButton: core.serialization.Schema<
  any,
  WhatsAppTemplateComponentButton
> = core.serialization.object({
  type: core.serialization.string(),
  text: core.serialization.string().optional(),
  url: core.serialization.string().optional(),
});
export const whatsAppTemplateComponentButtonResponse = whatsAppTemplateComponentButton;
export const whatsAppTemplateComponentButtonRequest = whatsAppTemplateComponentButton;
