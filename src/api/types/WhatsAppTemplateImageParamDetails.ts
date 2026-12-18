import * as core from '../../core';

export interface WhatsAppTemplateImageParamDetails {
  link: string;
}
/**
 * zurg schema for the WhatsAppTemplateImageParamDetails model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const whatsAppTemplateImageParamDetails: core.serialization.Schema<
  any,
  WhatsAppTemplateImageParamDetails
> = core.serialization.object({
  link: core.serialization.string(),
});
export const whatsAppTemplateImageParamDetailsResponse = whatsAppTemplateImageParamDetails;
export const whatsAppTemplateImageParamDetailsRequest = whatsAppTemplateImageParamDetails;
